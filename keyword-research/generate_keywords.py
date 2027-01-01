#!/usr/bin/env python3
"""
STACKFLORA keyword universe generator.

Builds a structured candidate keyword list (service x provider-noun x location x modifier,
plus industry and informational sets) for India and 7 other countries, in English plus the
local language of each market. It is a CANDIDATE list: search volume / difficulty are left
blank on purpose and must be filled from Semrush / Google Keyword Planner / GSC.

Run:  python3 keyword-research/generate_keywords.py
Out:  keyword-research/stackflora_keywords.csv  and  stackflora_keywords.xlsx
"""
import csv, itertools, os, random
from collections import Counter, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
random.seed(7)

# ------------------------------------------------------------------ services
# (name, group, weight, noun-set, target page)
DEV = ["company", "agency", "developer", "services", "firm", "freelancer"]
MKT = ["company", "agency", "expert", "services", "consultant", "freelancer"]
DSN = ["company", "agency", "designer", "studio", "services", "freelancer"]
SVC = [
    # tier 1
    ("website development", "Web development", 1.0, DEV, "/services/web-design-development/"),
    ("web development", "Web development", 1.0, DEV, "/services/web-design-development/"),
    ("web design", "Web design", 1.0, DSN, "/services/web-design-development/"),
    ("website design", "Web design", 1.0, DSN, "/services/web-design-development/"),
    ("custom website development", "Web development", 0.95, DEV, "/services/web-design-development/"),
    ("ecommerce website development", "Ecommerce", 1.0, DEV, "NEW /services/ecommerce-website-development/"),
    ("wordpress website development", "Web development", 0.95, DEV, "NEW /services/wordpress-development/"),
    ("seo", "SEO", 1.0, MKT, "NEW /services/seo/"),
    ("digital marketing", "Digital marketing", 1.0, MKT, "/services/growth-marketing/"),
    ("google ads management", "Paid ads", 0.9, MKT, "NEW /services/google-ads/"),
    ("social media marketing", "Social media", 0.9, MKT, "NEW /services/social-media-marketing/"),
    # tier 2
    ("react js development", "Web development", 0.7, DEV, "NEW /services/react-js-development/"),
    ("mern stack development", "Web development", 0.7, DEV, "NEW /services/mern-stack-development/"),
    ("shopify development", "Ecommerce", 0.7, DEV, "NEW /services/shopify-development/"),
    ("woocommerce development", "Ecommerce", 0.6, DEV, "NEW /services/woocommerce-development/"),
    ("local seo", "SEO", 0.8, MKT, "NEW /services/local-seo/"),
    ("technical seo", "SEO", 0.65, MKT, "NEW /services/technical-seo/"),
    ("seo audit", "SEO", 0.6, MKT, "NEW /services/seo-audit/"),
    ("ecommerce seo", "SEO", 0.6, MKT, "NEW /services/ecommerce-seo/"),
    ("ppc", "Paid ads", 0.7, MKT, "NEW /services/google-ads/"),
    ("meta ads", "Paid ads", 0.7, MKT, "NEW /services/meta-ads/"),
    ("facebook ads", "Paid ads", 0.65, MKT, "NEW /services/meta-ads/"),
    ("performance marketing", "Paid ads", 0.75, MKT, "/services/growth-marketing/"),
    ("lead generation", "Digital marketing", 0.65, MKT, "/services/growth-marketing/"),
    ("content marketing", "Digital marketing", 0.55, MKT, "/services/growth-marketing/"),
    ("email marketing", "Digital marketing", 0.5, MKT, "/services/growth-marketing/"),
    ("instagram marketing", "Social media", 0.55, MKT, "NEW /services/social-media-marketing/"),
    ("branding", "Branding", 0.75, DSN, "/services/brand-strategy-design/"),
    ("logo design", "Branding", 0.7, DSN, "/services/brand-strategy-design/"),
    ("ui ux design", "Web design", 0.7, DSN, "NEW /services/ui-ux-design/"),
    ("landing page design", "Web design", 0.6, DSN, "NEW /services/landing-page-design/"),
    ("website redesign", "Web design", 0.6, DSN, "/services/web-design-development/"),
    ("business website", "Web development", 0.7, DEV, "/services/web-design-development/"),
    ("web application development", "Software", 0.65, DEV, "NEW /services/web-application-development/"),
    ("mobile app development", "Software", 0.7, DEV, "NEW /services/mobile-app-development/"),
    ("software development", "Software", 0.6, DEV, "NEW /services/custom-software-development/"),
    ("crm development", "Software", 0.45, DEV, "NEW /services/custom-software-development/"),
    ("website maintenance", "Web development", 0.45, DEV, "/services/web-design-development/"),
    ("brand strategy", "Branding", 0.5, MKT, "/services/brand-strategy-design/"),
    # tier 3 (AEO / GEO / LLM era)
    ("aeo", "AI search", 0.45, MKT, "NEW /services/ai-search-optimization/"),
    ("answer engine optimization", "AI search", 0.45, MKT, "NEW /services/ai-search-optimization/"),
    ("geo generative engine optimization", "AI search", 0.4, MKT, "NEW /services/ai-search-optimization/"),
    ("llm seo", "AI search", 0.4, MKT, "NEW /services/ai-search-optimization/"),
    ("ai search optimization", "AI search", 0.4, MKT, "NEW /services/ai-search-optimization/"),
    ("schema markup", "SEO", 0.35, MKT, "NEW /services/technical-seo/"),
    ("website speed optimization", "SEO", 0.4, DEV, "NEW /services/website-speed-optimization/"),
    ("google business profile optimization", "SEO", 0.5, MKT, "NEW /services/local-seo/"),
    ("online reputation management", "Digital marketing", 0.35, MKT, "/services/growth-marketing/"),
    ("whatsapp marketing", "Social media", 0.35, MKT, "/services/growth-marketing/"),
    ("youtube seo", "SEO", 0.3, MKT, "NEW /services/seo/"),
    ("amazon seo", "SEO", 0.3, MKT, "NEW /services/ecommerce-seo/"),
]

INDUSTRIES = [
    "restaurants", "hotels", "doctors", "clinics", "hospitals", "dentists", "schools", "coaching institutes",
    "colleges", "real estate", "builders", "lawyers", "ca firms", "gyms", "salons", "manufacturers",
    "exporters", "jewellers", "fashion brands", "startups", "ngos", "travel agencies", "car dealers",
    "saas companies", "ecommerce stores", "wedding planners", "interior designers", "logistics companies",
]

# ------------------------------------------------------------------ locations
# (name, type, weight)
INDIA_STATES = [
    "Uttar Pradesh", "Maharashtra", "Delhi", "Karnataka", "Tamil Nadu", "Gujarat", "Rajasthan", "West Bengal",
    "Telangana", "Andhra Pradesh", "Kerala", "Madhya Pradesh", "Bihar", "Punjab", "Haryana", "Odisha",
    "Jharkhand", "Chhattisgarh", "Uttarakhand", "Assam", "Himachal Pradesh", "Goa", "Jammu and Kashmir",
    "Chandigarh", "Tripura", "Meghalaya", "Manipur", "Nagaland", "Arunachal Pradesh", "Mizoram", "Sikkim",
    "Puducherry", "Ladakh", "Andaman and Nicobar Islands", "Dadra and Nagar Haveli and Daman and Diu", "Lakshadweep",
]
INDIA_TIER1 = [
    "Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune", "Ahmedabad", "Noida", "Gurgaon",
    "Lucknow", "Jaipur", "Chandigarh",
]
INDIA_UP_FOCUS = [  # home market of the studio (areaServed)
    "Lucknow", "Kanpur", "Varanasi", "Prayagraj", "Agra", "Meerut", "Ghaziabad", "Noida", "Greater Noida", "Gorakhpur",
    "Bareilly", "Aligarh", "Moradabad", "Saharanpur", "Jhansi", "Mathura", "Firozabad", "Ayodhya", "Azamgarh",
    "Ballia", "Mau", "Jaunpur", "Ghazipur", "Sultanpur", "Basti", "Deoria", "Etawah", "Mainpuri", "Sitapur",
    "Hardoi", "Unnao", "Rae Bareli", "Banda", "Orai", "Lakhimpur Kheri", "Pilibhit", "Shahjahanpur", "Budaun",
    "Rampur", "Muzaffarnagar", "Bulandshahr", "Hapur", "Amroha", "Sambhal", "Fatehpur", "Mirzapur", "Bhadohi",
    "Chandauli", "Sonbhadra", "Maharajganj", "Kushinagar", "Siddharthnagar", "Bahraich", "Gonda", "Barabanki",
    "Amethi", "Kannauj", "Farrukhabad", "Etah", "Kasganj", "Hathras", "Auraiya", "Chitrakoot", "Lalitpur",
    "Mahoba", "Hamirpur", "Ambedkar Nagar", "Sant Kabir Nagar", "Shravasti", "Balrampur", "Kaushambi",
]
INDIA_OTHER = [
    "Surat", "Indore", "Bhopal", "Nagpur", "Patna", "Vadodara", "Visakhapatnam", "Coimbatore", "Kochi",
    "Thiruvananthapuram", "Bhubaneswar", "Ranchi", "Raipur", "Dehradun", "Guwahati", "Jodhpur", "Udaipur", "Kota",
    "Amritsar", "Ludhiana", "Jalandhar", "Faridabad", "Nashik", "Aurangabad", "Rajkot", "Madurai", "Mysore",
    "Mangalore", "Vijayawada", "Tiruchirappalli", "Salem", "Jabalpur", "Gwalior", "Ujjain", "Jamshedpur",
    "Dhanbad", "Siliguri", "Cuttack", "Allahabad", "Srinagar", "Jammu", "Shimla", "Panaji", "Puducherry",
    "Navi Mumbai", "Thane", "Gandhinagar", "Bhilai", "Durgapur", "Ajmer", "Bikaner", "Hubli", "Belgaum",
    "Warangal", "Guntur", "Nellore", "Tirupati", "Kozhikode", "Thrissur", "Kolhapur", "Solapur", "Sangli",
    "Haridwar", "Rishikesh", "Haldwani", "Gaya", "Muzaffarpur", "Bhagalpur", "Darbhanga", "Rohtak", "Panipat",
    "Karnal", "Hisar", "Ambala", "Sonipat", "Bathinda", "Patiala", "Mohali", "Pathankot", "Imphal", "Shillong",
    "Agartala", "Dibrugarh", "Silchar", "Jorhat", "Gangtok", "Itanagar", "Aizawl", "Kohima",
]
COUNTRIES = {
    "USA": ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego",
            "Dallas", "San Jose", "Austin", "Jacksonville", "Fort Worth", "Columbus", "Charlotte", "San Francisco",
            "Indianapolis", "Seattle", "Denver", "Washington DC", "Boston", "Nashville", "Detroit", "Portland",
            "Las Vegas", "Miami", "Atlanta", "Orlando", "Tampa", "Minneapolis", "Salt Lake City", "Raleigh"],
    "UK": ["London", "Manchester", "Birmingham", "Leeds", "Glasgow", "Liverpool", "Bristol", "Sheffield", "Edinburgh",
           "Leicester", "Newcastle", "Cardiff", "Nottingham", "Southampton", "Belfast", "Brighton", "Reading",
           "Oxford", "Cambridge", "Aberdeen"],
    "Canada": ["Toronto", "Montreal", "Vancouver", "Calgary", "Edmonton", "Ottawa", "Winnipeg", "Quebec City",
               "Hamilton", "Kitchener", "Mississauga", "Brampton", "Surrey", "Halifax", "London Ontario", "Victoria",
               "Saskatoon", "Regina"],
}
GENERIC_NOUN_OVERRIDE = {"seo": ["company", "agency", "expert", "services", "consultant", "freelancer", "specialist"]}

# English patterns: (pattern, intent, weight, needs_noun)
EN_PATTERNS = [
    ("{s} {n} in {l}", "Commercial", 1.0, True),
    ("best {s} {n} in {l}", "Commercial", 0.95, True),
    ("top {s} {n} in {l}", "Commercial", 0.9, True),
    ("{s} {n} {l}", "Commercial", 0.85, True),
    ("{l} {s} {n}", "Commercial", 0.7, True),
    ("affordable {s} {n} in {l}", "Commercial", 0.7, True),
    ("hire {s} {n} in {l}", "Transactional", 0.75, True),
    ("{s} in {l}", "Commercial", 0.8, False),
    ("{s} cost in {l}", "Commercial", 0.8, False),
    ("{s} price in {l}", "Commercial", 0.75, False),
    ("{s} packages in {l}", "Commercial", 0.6, False),
    ("how much does {s} cost in {l}", "Informational", 0.5, False),
    ("{s} {n} for small business in {l}", "Commercial", 0.55, True),
    ("cheap {s} {n} in {l}", "Commercial", 0.45, True),
    ("{s} {n} near {l}", "Local", 0.45, True),
]

# --- local language seeds ---------------------------------------------------
RU = {
    "svc": [("разработка сайтов", "Web development", "/services/web-design-development/"),
            ("создание сайтов", "Web development", "/services/web-design-development/"),
            ("веб дизайн", "Web design", "/services/web-design-development/"),
            ("seo продвижение", "SEO", "NEW /services/seo/"),
            ("продвижение сайтов", "SEO", "NEW /services/seo/"),
            ("контекстная реклама", "Paid ads", "NEW /services/google-ads/"),
            ("таргетированная реклама", "Paid ads", "NEW /services/meta-ads/"),
            ("разработка интернет магазина", "Ecommerce", "NEW /services/ecommerce-website-development/"),
            ("разработка мобильных приложений", "Software", "NEW /services/mobile-app-development/"),
            ("создание логотипа", "Branding", "/services/brand-strategy-design/"),
            ("smm продвижение", "Social media", "NEW /services/social-media-marketing/"),
            ("интернет маркетинг", "Digital marketing", "/services/growth-marketing/"),
            ("создание сайта под ключ", "Web development", "/services/web-design-development/"),
            ("разработка сайта на wordpress", "Web development", "NEW /services/wordpress-development/")],
    "cities": [("Москва", "Москве"), ("Санкт-Петербург", "Санкт-Петербурге"), ("Новосибирск", "Новосибирске"),
               ("Екатеринбург", "Екатеринбурге"), ("Казань", "Казани"), ("Нижний Новгород", "Нижнем Новгороде"),
               ("Челябинск", "Челябинске"), ("Самара", "Самаре"), ("Омск", "Омске"), ("Ростов-на-Дону", "Ростове-на-Дону"),
               ("Уфа", "Уфе"), ("Красноярск", "Красноярске"), ("Воронеж", "Воронеже"), ("Пермь", "Перми"),
               ("Волгоград", "Волгограде"), ("Краснодар", "Краснодаре"), ("Саратов", "Саратове"), ("Тюмень", "Тюмени")],
    "pat": [("{s} в {c}", "Commercial"), ("{s} {n} в {c}", "Commercial"), ("заказать {s} в {c}", "Transactional"),
            ("{s} цена {n}", "Commercial"), ("{s} стоимость в {c}", "Commercial"), ("{s} недорого в {c}", "Commercial"),
            ("{s} под ключ в {c}", "Commercial"), ("лучшие компании {s} {n}", "Commercial"),
            ("агентство {s} в {c}", "Commercial"), ("студия {s} в {c}", "Commercial"), ("{s} отзывы {n}", "Commercial")],
    "words": {"n": ["Москва", "СПб", "цена", "москве", "россия"]},
}
JA = {
    "svc": [("ホームページ制作", "Web development", "/services/web-design-development/"),
            ("ウェブ制作", "Web development", "/services/web-design-development/"),
            ("webデザイン", "Web design", "/services/web-design-development/"),
            ("seo対策", "SEO", "NEW /services/seo/"),
            ("リスティング広告運用", "Paid ads", "NEW /services/google-ads/"),
            ("ecサイト制作", "Ecommerce", "NEW /services/ecommerce-website-development/"),
            ("ロゴ制作", "Branding", "/services/brand-strategy-design/"),
            ("アプリ開発", "Software", "NEW /services/mobile-app-development/"),
            ("sns運用代行", "Social media", "NEW /services/social-media-marketing/"),
            ("webマーケティング", "Digital marketing", "/services/growth-marketing/"),
            ("wordpress制作", "Web development", "NEW /services/wordpress-development/"),
            ("ランディングページ制作", "Web design", "NEW /services/landing-page-design/")],
    "cities": ["東京", "大阪", "名古屋", "横浜", "福岡", "札幌", "神戸", "京都", "仙台", "広島", "川崎", "さいたま", "千葉",
               "那覇", "静岡", "新潟", "熊本", "岡山", "金沢", "長野", "宇都宮", "鹿児島"],
    "pat": [("{c} {s}", "Commercial"), ("{c} {s} 会社", "Commercial"), ("{c} {s} 費用", "Commercial"),
            ("{c} {s} 料金", "Commercial"), ("{c} {s} おすすめ", "Commercial"), ("{c} {s} 安い", "Commercial"),
            ("{c} {s} 相場", "Commercial"), ("{c} {s} 比較", "Commercial"), ("{c} {s} 依頼", "Transactional"),
            ("{c} {s} 格安", "Commercial"), ("{c} {s} 個人事業主", "Commercial"), ("{c}の{s}会社", "Commercial")],
}
ZH = {
    "svc": [("网站开发", "Web development", "/services/web-design-development/"),
            ("网站建设", "Web development", "/services/web-design-development/"),
            ("网站设计", "Web design", "/services/web-design-development/"),
            ("seo优化", "SEO", "NEW /services/seo/"),
            ("电商网站开发", "Ecommerce", "NEW /services/ecommerce-website-development/"),
            ("小程序开发", "Software", "NEW /services/mobile-app-development/"),
            ("app开发", "Software", "NEW /services/mobile-app-development/"),
            ("品牌设计", "Branding", "/services/brand-strategy-design/"),
            ("logo设计", "Branding", "/services/brand-strategy-design/"),
            ("网络营销", "Digital marketing", "/services/growth-marketing/"),
            ("谷歌推广", "Paid ads", "NEW /services/google-ads/"),
            ("外贸网站建设", "Web development", "NEW /services/ecommerce-website-development/")],
    "cities": ["北京", "上海", "广州", "深圳", "杭州", "成都", "重庆", "武汉", "西安", "南京", "天津", "苏州", "长沙", "郑州",
               "青岛", "厦门", "宁波", "合肥", "东莞", "佛山", "济南", "福州", "昆明", "无锡"],
    "pat": [("{c}{s}公司", "Commercial"), ("{c}{s}费用", "Commercial"), ("{c}{s}多少钱", "Commercial"),
            ("{c}{s}哪家好", "Commercial"), ("{c}{s}价格", "Commercial"), ("{c}专业{s}", "Commercial"),
            ("{c}{s}报价", "Commercial"), ("{c}{s}外包", "Transactional"), ("{c}{s}服务", "Commercial"),
            ("{c}做{s}", "Commercial"), ("{c}{s}推荐", "Commercial"), ("{c}{s}定制", "Commercial")],
}
TH = {
    "svc": [("รับทำเว็บไซต์", "Web development", "/services/web-design-development/"),
            ("ออกแบบเว็บไซต์", "Web design", "/services/web-design-development/"),
            ("รับทำ seo", "SEO", "NEW /services/seo/"),
            ("รับทำ google ads", "Paid ads", "NEW /services/google-ads/"),
            ("รับยิงแอด facebook", "Paid ads", "NEW /services/meta-ads/"),
            ("รับทำการตลาดออนไลน์", "Digital marketing", "/services/growth-marketing/"),
            ("ทำเว็บไซต์ร้านค้าออนไลน์", "Ecommerce", "NEW /services/ecommerce-website-development/"),
            ("ออกแบบโลโก้", "Branding", "/services/brand-strategy-design/"),
            ("รับทำแอพ", "Software", "NEW /services/mobile-app-development/"),
            ("รับทำเว็บไซต์ wordpress", "Web development", "NEW /services/wordpress-development/"),
            ("รับทำโซเชียลมีเดีย", "Social media", "NEW /services/social-media-marketing/"),
            ("รับทำ landing page", "Web design", "NEW /services/landing-page-design/")],
    "cities": ["กรุงเทพ", "เชียงใหม่", "ภูเก็ต", "พัทยา", "ขอนแก่น", "หาดใหญ่", "นนทบุรี", "ชลบุรี", "นครราชสีมา",
               "อุดรธานี", "เชียงราย", "ระยอง", "สุราษฎร์ธานี", "นครสวรรค์", "พิษณุโลก", "สมุทรปราการ", "ปทุมธานี", "อยุธยา"],
    "pat": [("{s} {c}", "Commercial"), ("{s} ราคา {c}", "Commercial"), ("{s} ราคาถูก {c}", "Commercial"),
            ("บริษัท {s} {c}", "Commercial"), ("{s} ที่ไหนดี {c}", "Commercial"), ("{s} ราคาเท่าไหร่", "Commercial"),
            ("{s} {c} รีวิว", "Commercial"), ("จ้าง {s} {c}", "Transactional"), ("{s} มืออาชีพ {c}", "Commercial"),
            ("{s} ครบวงจร {c}", "Commercial"), ("{s} ราคาไม่แพง {c}", "Commercial")],
}

# --- India Hindi / Hinglish --------------------------------------------------
HING_SVC = [("website", "website banane wali company", "Web development", "/services/web-design-development/"),
            ("website", "website banwane ka kharcha", "Web development", "/services/web-design-development/"),
            ("website", "website development company", "Web development", "/services/web-design-development/"),
            ("seo", "seo company", "SEO", "NEW /services/seo/"),
            ("seo", "seo expert", "SEO", "NEW /services/seo/"),
            ("digital marketing", "digital marketing agency", "Digital marketing", "/services/growth-marketing/"),
            ("ads", "facebook ads agency", "Paid ads", "NEW /services/meta-ads/"),
            ("ads", "google ads expert", "Paid ads", "NEW /services/google-ads/"),
            ("logo", "logo design company", "Branding", "/services/brand-strategy-design/"),
            ("ecommerce", "online store banane wali company", "Ecommerce", "NEW /services/ecommerce-website-development/"),
            ("app", "mobile app banane wali company", "Software", "NEW /services/mobile-app-development/"),
            ("social", "social media marketing company", "Social media", "NEW /services/social-media-marketing/")]
HING_PAT = [("{x} in {c}", "Commercial"), ("{c} me {x}", "Commercial"), ("{c} mein {x}", "Commercial"),
            ("best {x} {c}", "Commercial"), ("{x} {c} price", "Commercial"), ("sasti {x} {c}", "Commercial"),
            ("{x} near {c}", "Local", ), ]
HI_SVC = [("वेबसाइट बनाने वाली कंपनी", "Web development", "/services/web-design-development/"),
          ("वेबसाइट डेवलपमेंट", "Web development", "/services/web-design-development/"),
          ("एसईओ सर्विस", "SEO", "NEW /services/seo/"),
          ("डिजिटल मार्केटिंग एजेंसी", "Digital marketing", "/services/growth-marketing/"),
          ("लोगो डिज़ाइन", "Branding", "/services/brand-strategy-design/"),
          ("ऑनलाइन स्टोर बनवाएं", "Ecommerce", "NEW /services/ecommerce-website-development/"),
          ("मोबाइल ऐप डेवलपमेंट", "Software", "NEW /services/mobile-app-development/"),
          ("सोशल मीडिया मार्केटिंग", "Social media", "NEW /services/social-media-marketing/")]
HI_CITY = [("लखनऊ", "Lucknow"), ("कानपुर", "Kanpur"), ("वाराणसी", "Varanasi"), ("प्रयागराज", "Prayagraj"), ("आगरा", "Agra"),
           ("मेरठ", "Meerut"), ("गाज़ियाबाद", "Ghaziabad"), ("नोएडा", "Noida"), ("गोरखपुर", "Gorakhpur"), ("बरेली", "Bareilly"),
           ("अलीगढ़", "Aligarh"), ("मुरादाबाद", "Moradabad"), ("झांसी", "Jhansi"), ("मथुरा", "Mathura"), ("अयोध्या", "Ayodhya"),
           ("दिल्ली", "Delhi"), ("मुंबई", "Mumbai"), ("जयपुर", "Jaipur"), ("पटना", "Patna"), ("भोपाल", "Bhopal"),
           ("इंदौर", "Indore"), ("रांची", "Ranchi"), ("देहरादून", "Dehradun"), ("चंडीगढ़", "Chandigarh"), ("अहमदाबाद", "Ahmedabad"),
           ("पुणे", "Pune"), ("कोलकाता", "Kolkata"), ("हैदराबाद", "Hyderabad"), ("बेंगलुरु", "Bangalore"), ("चेन्नई", "Chennai")]
HI_PAT = ["{c} में {s}", "{s} {c}", "{c} में सबसे अच्छी {s}", "{s} {c} कीमत", "{c} में सस्ती {s}", "{c} {s} खर्चा"]

INFO_TEMPLATES = [
    "what is {s}", "{s} cost", "{s} pricing", "how much does {s} cost", "how to choose a {s} {n}", "{s} guide",
    "{s} checklist", "{s} for small business", "{s} for startups", "{s} benefits", "{s} process", "{s} mistakes to avoid",
    "{s} tips", "{s} trends 2027", "is {s} worth it", "{s} vs freelancer", "{s} in-house vs agency", "{s} roi",
    "{s} questions to ask before hiring", "{s} timeline", "{s} for ecommerce", "{s} for local business",
]

# ------------------------------------------------------------------ build
rows = {}  # keyword -> dict (dedupe on lowercase)

def add(kw, lang, country, loc, loc_type, service, group, intent, pattern, score, target):
    k = kw.strip()
    if not k:
        return
    key = k.lower()
    if key in rows and rows[key]["_score"] >= score:
        return
    rows[key] = dict(keyword=k, language=lang, country=country, location=loc, location_type=loc_type,
                     service=service, service_group=group, intent=intent, pattern=pattern,
                     suggested_target_page=target, _score=score)

def loc_list_india():
    out = []
    out += [(c, "City (Tier-1)", 1.0) for c in INDIA_TIER1]
    out += [(c, "City (UP focus)", 0.95) for c in INDIA_UP_FOCUS if c not in INDIA_TIER1]
    out += [(c, "City", 0.6) for c in INDIA_OTHER if c not in INDIA_TIER1 and c not in INDIA_UP_FOCUS]
    out += [(s, "State/UT", 0.85) for s in INDIA_STATES]
    out += [("India", "Country", 1.0)]
    return out

def english_block(country, locs, country_weight):
    for (s, group, sw, nouns, page) in SVC:
        nn = GENERIC_NOUN_OVERRIDE.get(s, nouns)
        for (l, ltype, lw) in locs:
            for (pat, intent, pw, needs_n) in EN_PATTERNS:
                if needs_n:
                    for n in nn:
                        kw = pat.format(s=s, n=n, l=l)
                        add(kw, "English", country, l, ltype, s, group, intent, pat, sw * lw * pw * country_weight * (1.0 if n in ("company", "agency", "services") else 0.8), page)
                else:
                    kw = pat.format(s=s, l=l)
                    add(kw, "English", country, l, ltype, s, group, intent, pat, sw * lw * pw * country_weight, page)
        # industry sets for top locations only
        top = [x for x in locs if x[2] >= 0.95][:25]
        for ind in INDUSTRIES:
            for (l, ltype, lw) in top[:8]:
                add(f"{s} for {ind} in {l}", "English", country, l, ltype, s, group, "Commercial", "{s} for {ind} in {l}", sw * lw * 0.45 * country_weight, page)
                add(f"{ind} {s} {nn[0]} in {l}", "English", country, l, ltype, s, group, "Commercial", "{ind} {s} {n} in {l}", sw * lw * 0.4 * country_weight, page)

# 1) India English
english_block("India", loc_list_india(), 1.0)
# 2) USA / UK / Canada English
for country, cities in COUNTRIES.items():
    locs = [(c, "City", 0.9 if i < 10 else 0.6) for i, c in enumerate(cities)] + [(country if country != "USA" else "USA", "Country", 1.0)]
    if country == "USA":
        locs.append(("United States", "Country", 1.0))
    english_block(country, locs, 0.8)
# Asia/Russia English (international buyers search in English too)
EN_ONLY = {"Thailand": ["Bangkok", "Chiang Mai", "Phuket", "Pattaya", "Khon Kaen", "Hat Yai"],
           "Japan": ["Tokyo", "Osaka", "Nagoya", "Yokohama", "Fukuoka", "Sapporo", "Kyoto", "Kobe"],
           "China": ["Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Hangzhou", "Chengdu"],
           "Russia": ["Moscow", "Saint Petersburg", "Novosibirsk", "Yekaterinburg", "Kazan"]}
for country, cities in EN_ONLY.items():
    locs = [(c, "City", 0.9) for c in cities] + [(country, "Country", 1.0)]
    english_block(country, locs, 0.55)

# 3) Local-language blocks
for (cfg, lang, country, ctype) in [(JA, "Japanese", "Japan", "City"), (ZH, "Chinese (Simplified)", "China", "City"),
                                    (TH, "Thai", "Thailand", "City")]:
    for (s, group, page) in cfg["svc"]:
        sw = 0.9 if group in ("Web development", "SEO", "Digital marketing") else 0.7
        for c in cfg["cities"]:
            for (pat, intent) in cfg["pat"]:
                add(pat.format(s=s, c=c), lang, country, c, ctype, s, group, intent, pat, sw * 0.9, page)
        for (pat, intent) in cfg["pat"]:
            if "{c}" not in pat:
                add(pat.format(s=s, c=""), lang, country, country, "Country", s, group, intent, pat, sw, page)
for (s, group, page) in RU["svc"]:
    sw = 0.9 if group in ("Web development", "SEO", "Digital marketing") else 0.7
    for (c, cp) in RU["cities"]:
        for (pat, intent) in RU["pat"]:
            if "{n}" in pat:
                for n in (c, cp):
                    add(pat.format(s=s, c=cp, n=n), "Russian", "Russia", c, "City", s, group, intent, pat, sw * 0.8, page)
            else:
                add(pat.format(s=s, c=cp), "Russian", "Russia", c, "City", s, group, intent, pat, sw * 0.9, page)

# 4) India Hinglish + Hindi
for (_, x, group, page) in HING_SVC:
    for (c, ltype, lw) in loc_list_india():
        if ltype == "State/UT":
            continue
        for p in HING_PAT:
            pat, intent = p[0], p[1]
            add(pat.format(x=x, c=c), "Hinglish", "India", c, ltype, x, group, intent, pat, 0.8 * lw * 0.85, page)
for (s, group, page) in HI_SVC:
    for (chi, cen) in HI_CITY:
        for pat in HI_PAT:
            add(pat.format(s=s, c=chi), "Hindi", "India", cen, "City", s, group, "Commercial", pat, 0.75, page)

# 5) Informational (country-agnostic, blog / guide targets)
for (s, group, sw, nouns, page) in SVC:
    for t in INFO_TEMPLATES:
        add(t.format(s=s, n=nouns[0]), "English", "Global", "", "None", s, group, "Informational", t, sw * 0.7, "NEW blog / guide (/insights/)")
    for ind in INDUSTRIES:
        add(f"{s} for {ind}", "English", "Global", "", "None", s, group, "Informational", "{s} for {ind}", sw * 0.55, "NEW industry page")

# ------------------------------------------------------------------ select
QUOTA = {"India": 24000, "USA": 5500, "UK": 4500, "Canada": 4500, "Japan": 3000, "China": 2500, "Thailand": 2500, "Russia": 2500,
         "Global": 800}
by_c = defaultdict(list)
for r in rows.values():
    by_c[r["country"]].append(r)
for c in by_c:
    by_c[c].sort(key=lambda r: (-r["_score"], r["keyword"]))

selected, short = [], 0
for c, q in QUOTA.items():
    pool = by_c.get(c, [])
    take = pool[:q]
    selected += take
    short += max(0, q - len(take))
# top-up any shortfall from the largest English pools (India / USA / UK / Canada)
if short:
    already = {r["keyword"].lower() for r in selected}
    extra = []
    for c in ("India", "USA", "UK", "Canada"):
        extra += [r for r in by_c[c] if r["keyword"].lower() not in already]
    extra.sort(key=lambda r: -r["_score"])
    selected += extra[:short]

# priority tier by overall score rank
selected.sort(key=lambda r: (-r["_score"], r["keyword"]))
n = len(selected)
for i, r in enumerate(selected):
    r["priority"] = "P1" if i < n * 0.15 else ("P2" if i < n * 0.5 else "P3")
    r["search_volume"] = ""      # fill from Semrush / Keyword Planner
    r["keyword_difficulty"] = ""
    r["current_gsc_position"] = ""

FIELDS = ["keyword", "priority", "country", "language", "location", "location_type", "service", "service_group", "intent",
          "pattern", "suggested_target_page", "search_volume", "keyword_difficulty", "current_gsc_position"]
with open(os.path.join(HERE, "stackflora_keywords.csv"), "w", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=FIELDS, extrasaction="ignore")
    w.writeheader()
    w.writerows(selected)

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
wb = Workbook()
ws = wb.active; ws.title = "Keywords"
ws.append(FIELDS)
for r in selected:
    ws.append([r.get(k, "") for k in FIELDS])
for c in ws[1]:
    c.font = Font(bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="19191B")
ws.freeze_panes = "B2"; ws.auto_filter.ref = ws.dimensions
for col, wd in zip("ABCDEFGHIJKLMN", [52, 9, 10, 18, 22, 16, 30, 18, 14, 34, 48, 14, 14, 18]):
    ws.column_dimensions[col].width = wd

def summary(title, key):
    s = wb.create_sheet(title)
    cnt = Counter(r[key] for r in selected)
    s.append([key, "keywords", "P1", "P2", "P3"])
    for k, v in sorted(cnt.items(), key=lambda x: -x[1]):
        pc = Counter(r["priority"] for r in selected if r[key] == k)
        s.append([k, v, pc["P1"], pc["P2"], pc["P3"]])
    for c in s[1]:
        c.font = Font(bold=True)
    s.column_dimensions["A"].width = 38
summary("By country", "country"); summary("By service group", "service_group"); summary("By language", "language")
summary("By target page", "suggested_target_page"); summary("By intent", "intent")

rd = wb.create_sheet("READ ME", 0)
for line in [
    "STACKFLORA keyword universe (candidate list)",
    f"Total keywords: {n:,}",
    "",
    "What this is: a structured, de-duplicated list of search phrases real buyers could use, built from services x provider words x",
    "locations x modifiers, in English plus Hindi/Hinglish, Russian, Japanese, Chinese (Simplified) and Thai.",
    "What this is NOT: it contains NO search volume or difficulty. Those columns are blank on purpose. A candidate keyword may have",
    "zero searches. Do not publish pages for all of it.",
    "",
    "Next step: bulk-upload the CSV to Semrush (Keyword Manager / Overview bulk analysis) or Google Keyword Planner to fill",
    "search_volume and keyword_difficulty, then drop keywords with no demand. Use GSC Performance export to fill current position.",
    "Priority P1/P2/P3 is a heuristic (service importance x location x intent) until real volume is added.",
    "Local-language keywords should be reviewed by a native speaker before any page is written for them.",
    "'NEW /...' in suggested_target_page means that page does not exist on the site yet.",
]:
    rd.append([line])
rd.column_dimensions["A"].width = 130; rd["A1"].font = Font(bold=True, size=14)
wb.save(os.path.join(HERE, "stackflora_keywords.xlsx"))
print("TOTAL", n, "| pools:", {c: len(v) for c, v in by_c.items()}, "| shortfall topped up:", short)
print(Counter(r["country"] for r in selected))
