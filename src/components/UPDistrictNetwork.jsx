
import React, { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  MapPin,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Search,
  Globe,
  Code2,
  Megaphone,
  ShoppingBag,
  SearchCheck,
  Building2,
  CheckCircle2,
  MapPinned,
  Sparkles,
  X,
  BriefcaseBusiness,
  Target,
  Smartphone,
  Store,
  TrendingUp,
  Earth,
  UserRound,
} from "lucide-react";

import {
  MapContainer,
  GeoJSON,
  useMap,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

gsap.registerPlugin(ScrollTrigger);

/* =====================================================
   STACK FLORA - UTTAR PRADESH SERVICE NETWORK
===================================================== */

const GEOJSON_URL =
  "https://raw.githubusercontent.com/datta07/INDIAN-SHAPEFILES/master/STATES/UTTAR%20PRADESH/UTTAR%20PRADESH_DISTRICTS.geojson";

const CONTACT_URL = "/contact/";

const DISTRICT_COLORS = [
  "#FCA5A5",
  "#FDBA74",
  "#FDE68A",
  "#BEF264",
  "#86EFAC",
  "#6EE7B7",
  "#67E8F9",
  "#7DD3FC",
  "#93C5FD",
  "#A5B4FC",
  "#C4B5FD",
  "#D8B4FE",
  "#F0ABFC",
  "#F9A8D4",
  "#FDA4AF",
];

/* =====================================================
   ALL 75 UTTAR PRADESH DISTRICTS
===================================================== */

export const upDistricts = [
  { id: 1, name: "Agra", division: "Agra" },
  { id: 2, name: "Aligarh", division: "Aligarh" },
  { id: 3, name: "Ambedkar Nagar", division: "Ayodhya" },
  { id: 4, name: "Amethi", division: "Ayodhya" },
  { id: 5, name: "Amroha", division: "Moradabad" },
  { id: 6, name: "Auraiya", division: "Kanpur" },
  { id: 7, name: "Ayodhya", division: "Ayodhya" },
  { id: 8, name: "Azamgarh", division: "Azamgarh" },
  { id: 9, name: "Baghpat", division: "Meerut" },
  { id: 10, name: "Bahraich", division: "Devipatan" },
  { id: 11, name: "Ballia", division: "Azamgarh" },
  { id: 12, name: "Balrampur", division: "Devipatan" },
  { id: 13, name: "Banda", division: "Chitrakoot" },
  { id: 14, name: "Barabanki", division: "Ayodhya" },
  { id: 15, name: "Bareilly", division: "Bareilly" },
  { id: 16, name: "Basti", division: "Basti" },
  { id: 17, name: "Bhadohi", division: "Mirzapur" },
  { id: 18, name: "Bijnor", division: "Moradabad" },
  { id: 19, name: "Budaun", division: "Bareilly" },
  { id: 20, name: "Bulandshahr", division: "Meerut" },
  { id: 21, name: "Chandauli", division: "Varanasi" },
  { id: 22, name: "Chitrakoot", division: "Chitrakoot" },
  { id: 23, name: "Deoria", division: "Gorakhpur" },
  { id: 24, name: "Etah", division: "Aligarh" },
  { id: 25, name: "Etawah", division: "Kanpur" },
  { id: 26, name: "Farrukhabad", division: "Kanpur" },
  { id: 27, name: "Fatehpur", division: "Prayagraj" },
  { id: 28, name: "Firozabad", division: "Agra" },
  { id: 29, name: "Gautam Buddha Nagar", division: "Meerut" },
  { id: 30, name: "Ghaziabad", division: "Meerut" },
  { id: 31, name: "Ghazipur", division: "Varanasi" },
  { id: 32, name: "Gonda", division: "Devipatan" },
  { id: 33, name: "Gorakhpur", division: "Gorakhpur" },
  { id: 34, name: "Hamirpur", division: "Chitrakoot" },
  { id: 35, name: "Hapur", division: "Meerut" },
  { id: 36, name: "Hardoi", division: "Lucknow" },
  { id: 37, name: "Hathras", division: "Aligarh" },
  { id: 38, name: "Jalaun", division: "Jhansi" },
  { id: 39, name: "Jaunpur", division: "Varanasi" },
  { id: 40, name: "Jhansi", division: "Jhansi" },
  { id: 41, name: "Kannauj", division: "Kanpur" },
  { id: 42, name: "Kanpur Dehat", division: "Kanpur" },
  { id: 43, name: "Kanpur Nagar", division: "Kanpur" },
  { id: 44, name: "Kasganj", division: "Aligarh" },
  { id: 45, name: "Kaushambi", division: "Prayagraj" },
  { id: 46, name: "Kushinagar", division: "Gorakhpur" },
  { id: 47, name: "Lakhimpur Kheri", division: "Lucknow" },
  { id: 48, name: "Lalitpur", division: "Jhansi" },
  { id: 49, name: "Lucknow", division: "Lucknow" },
  { id: 50, name: "Maharajganj", division: "Gorakhpur" },
  { id: 51, name: "Mahoba", division: "Chitrakoot" },
  { id: 52, name: "Mainpuri", division: "Agra" },
  { id: 53, name: "Mathura", division: "Agra" },
  { id: 54, name: "Mau", division: "Azamgarh" },
  { id: 55, name: "Meerut", division: "Meerut" },
  { id: 56, name: "Mirzapur", division: "Mirzapur" },
  { id: 57, name: "Moradabad", division: "Moradabad" },
  { id: 58, name: "Muzaffarnagar", division: "Saharanpur" },
  { id: 59, name: "Pilibhit", division: "Bareilly" },
  { id: 60, name: "Pratapgarh", division: "Prayagraj" },
  { id: 61, name: "Prayagraj", division: "Prayagraj" },
  { id: 62, name: "Rae Bareli", division: "Lucknow" },
  { id: 63, name: "Rampur", division: "Moradabad" },
  { id: 64, name: "Saharanpur", division: "Saharanpur" },
  { id: 65, name: "Sambhal", division: "Moradabad" },
  { id: 66, name: "Sant Kabir Nagar", division: "Basti" },
  { id: 67, name: "Shahjahanpur", division: "Bareilly" },
  { id: 68, name: "Shamli", division: "Saharanpur" },
  { id: 69, name: "Shravasti", division: "Devipatan" },
  { id: 70, name: "Siddharthnagar", division: "Basti" },
  { id: 71, name: "Sitapur", division: "Lucknow" },
  { id: 72, name: "Sonbhadra", division: "Mirzapur" },
  { id: 73, name: "Sultanpur", division: "Ayodhya" },
  { id: 74, name: "Unnao", division: "Lucknow" },
  { id: 75, name: "Varanasi", division: "Varanasi" },
];

/* =====================================================
   DIGITAL SERVICES
===================================================== */

export const districtServices = [
  {
    title: "SEO & Local Search",
    subtitle: "Get discovered on Google",
    description:
      "Improve your search visibility with Local SEO, Google Business Profile optimization, Google Maps visibility, keyword research, on-page SEO and technical SEO.",
    icon: SearchCheck,
    color: "bg-ink/5 text-ink",
    number: "01",
    features: [
      "Local SEO",
      "Google Business Profile",
      "Google Maps Optimization",
      "Keyword Research",
      "On-Page SEO",
      "Technical SEO",
    ],
  },
  {
    title: "Google Ads & PPC",
    subtitle: "Reach customers who are ready",
    description:
      "Generate qualified leads and website traffic through Google Search Ads, Display Ads, PPC campaigns, conversion tracking and performance optimization.",
    icon: Megaphone,
    color: "bg-ink/5 text-ink",
    number: "02",
    features: [
      "Google Search Ads",
      "Display Campaigns",
      "PPC Management",
      "Lead Generation",
      "Conversion Tracking",
      "Campaign Optimization",
    ],
  },
  {
    title: "Social Media & Meta Ads",
    subtitle: "Build a recognizable brand",
    description:
      "Grow your brand through Facebook and Instagram marketing, Meta Ads, social media management, content planning, creative campaigns and audience engagement.",
    icon: Globe,
    color: "bg-pink-50 text-pink-600",
    number: "03",
    features: [
      "Instagram Marketing",
      "Facebook Marketing",
      "Meta Ads",
      "Content Strategy",
      "Social Media Management",
      "Creative Campaigns",
    ],
  },
  {
    title: "Website & Custom Development",
    subtitle: "Build your digital presence",
    description:
      "Develop responsive business websites, landing pages, portfolio websites, custom web applications and scalable digital experiences.",
    icon: Code2,
    color: "bg-ink/5 text-ink",
    number: "04",
    features: [
      "Business Websites",
      "Landing Pages",
      "React Development",
      "Custom Web Applications",
      "Responsive Design",
      "Website Maintenance",
    ],
  },
  {
    title: "WordPress & E-commerce",
    subtitle: "Turn visitors into customers",
    description:
      "Build and improve online stores using WordPress and Shopify, including product pages, store setup, shopping experiences and conversion-focused design.",
    icon: ShoppingBag,
    color: "bg-ink/5 text-ink",
    number: "05",
    features: [
      "WordPress Websites",
      "Shopify Stores",
      "E-commerce Development",
      "Product Page Design",
      "Store Optimization",
      "Online Shopping Experience",
    ],
  },
];

/* =====================================================
   GEOJSON HELPERS
===================================================== */

const normalizeName = (value = "") =>
  value
    .toLowerCase()
    .replace(/district/g, "")
    .replace(/[^a-z]/g, "");

const districtAliases = {
  prayagraj: ["allahabad"],
  ayodhya: ["faizabad"],
  amroha: ["jyotibaphulenagar"],
  kasganj: ["kanshiramnagar"],
  bhadohi: ["santravidasnagar"],
  raebareli: ["rae bareli"],
};

function getFeatureName(feature) {
  const p = feature?.properties || {};

  const candidates = [
    p.district,
    p.DISTRICT,
    p.District,
    p.dtname,
    p.DTNAME,
    p.NAME_2,
    p.name,
    p.NAME,
    p.DIST_NAME,
    p.DISTRICT_N,
  ];

  return (
    candidates.find(
      (item) => typeof item === "string" && item.trim()
    ) || ""
  );
}

function matchDistrict(featureName, districtName) {
  const feature = normalizeName(featureName);
  const district = normalizeName(districtName);

  if (!feature || !district) return false;
  if (feature === district) return true;

  return (districtAliases[district] || []).some(
    (alias) => normalizeName(alias) === feature
  );
}

/* =====================================================
   MAP BOUNDS
===================================================== */

function MapBounds({ geoData }) {
  const map = useMap();

  useEffect(() => {
    if (!geoData || !window.L) return;

    try {
      const layer = window.L.geoJSON(geoData);
      const bounds = layer.getBounds();

      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [20, 20] });
      }
    } catch (error) {
      console.error("Map bounds error:", error);
    }
  }, [geoData, map]);

  return null;
}

/* =====================================================
   INTERACTIVE DISTRICT MAP
===================================================== */

function DistrictMap({
  activeDistrict,
  geoData,
  loading,
  error,
  onSelectDistrict,
}) {
  const [popup, setPopup] = useState(null);

  const getDistrictColor = (name) => {
    const value = normalizeName(name);

    const number = [...value].reduce(
      (total, char) => total + char.charCodeAt(0),
      0
    );

    return DISTRICT_COLORS[number % DISTRICT_COLORS.length];
  };

  const getStyle = (feature) => {
    const name = getFeatureName(feature);
    const selected = matchDistrict(name, activeDistrict);

    return {
      fillColor: selected ? "#19191b" : getDistrictColor(name),
      fillOpacity: selected ? 1 : 0.88,
      color: "#ffffff",
      weight: selected ? 2.8 : 1.5,
      opacity: 1,
    };
  };

  if (loading) {
    return (
      <div className="flex min-h-[430px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-ink/10 border-t-ink" />
          <p className="text-sm text-ink/55">
            Loading Uttar Pradesh map...
          </p>
        </div>
      </div>
    );
  }

  if (error || !geoData) {
    return (
      <div className="flex min-h-[430px] items-center justify-center p-8 text-center">
        <div>
          <MapPinned
            className="mx-auto mb-3 text-ink"
            size={36}
          />
          <p className="font-semibold text-ink">
            Map could not be loaded
          </p>
          <p className="mt-2 text-sm leading-6 text-ink/55">
            Please check your internet connection and refresh the page.
            You can still select districts from the district list.
          </p>
        </div>
      </div>
    );
  }

  return (
    <MapContainer
      center={[26.85, 80.95]}
      zoom={6}
      minZoom={5}
      maxZoom={10}
      scrollWheelZoom={false}
      zoomControl={false}
      attributionControl={false}
      className="h-full min-h-[430px] w-full"
      style={{ background: "#f6f5f1" }}
    >
      <GeoJSON
        key={activeDistrict}
        data={geoData}
        style={getStyle}
        onEachFeature={(feature, layer) => {
          const name = getFeatureName(feature);

          layer.bindTooltip(name, {
            sticky: true,
            direction: "top",
          });

          layer.on({
            click: (event) => {
              setPopup({
                name,
                position: event.latlng,
              });

              onSelectDistrict(name);
            },

            mouseover: (event) => {
              event.target.setStyle({
                weight: 3,
                color: "#19191b",
                fillOpacity: 1,
              });
            },

            mouseout: (event) => {
              event.target.setStyle(getStyle(feature));
            },
          });
        }}
      />

      <MapBounds geoData={geoData} />

      {popup && (
        <Popup
          position={popup.position}
          closeButton
          autoPan
          eventHandlers={{
            remove: () => setPopup(null),
          }}
        >
          <div className="min-w-[170px] p-1">
            <p className="text-xs text-ink/55">
              Stack Flora Service Area
            </p>

            <h3 className="mt-1 text-base font-bold text-ink">
              {popup.name}
            </h3>

            <p className="mt-2 text-xs text-ink/65">
              Digital services available in this district.
            </p>
          </div>
        </Popup>
      )}
    </MapContainer>
  );
}

/* =====================================================
   SERVICE CARD
===================================================== */

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article className="group h-full rounded-2xl border border-ink/5 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-ink/10 hover:shadow-[0_16px_45px_rgba(30,64,175,0.08)] sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className={`rounded-xl p-3 ${service.color}`}>
          <Icon size={22} />
        </div>

        <span className="text-xs font-bold tracking-widest text-ink/20">
          {service.number}
        </span>
      </div>

      <p className="mt-5 text-[10px] font-semibold uppercase tracking-wider text-ink/55">
        {service.subtitle}
      </p>

      <h4 className="mt-2 text-base font-bold leading-6 text-ink">
        {service.title}
      </h4>

      <p className="mt-3 text-sm leading-7 text-ink/65">
        {service.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {service.features.map((feature) => (
          <span
            key={feature}
            className="rounded-lg bg-ink/[.03] px-2.5 py-1.5 text-[10px] font-medium text-ink/65"
          >
            {feature}
          </span>
        ))}
      </div>
    </article>
  );
}

/* =====================================================
   MAIN COMPONENT
===================================================== */

export default function UPDistrictNetwork() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const detailRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(48);
  const [geoData, setGeoData] = useState(null);
  const [mapLoading, setMapLoading] = useState(true);
  const [mapError, setMapError] = useState(false);
  const [search, setSearch] = useState("");

  const activeDistrict = upDistricts[activeIndex];

  const progress = ((activeIndex + 1) / 75) * 100;

  /* LOAD MAP DATA */

  useEffect(() => {
    let mounted = true;

    async function loadMap() {
      try {
        setMapLoading(true);

        const response = await fetch(GEOJSON_URL);

        if (!response.ok) {
          throw new Error("Map data unavailable");
        }

        const data = await response.json();

        if (mounted) {
          setGeoData(data);
          setMapError(false);
        }
      } catch (error) {
        console.error("UP map error:", error);

        if (mounted) {
          setMapError(true);
        }
      } finally {
        if (mounted) {
          setMapLoading(false);
        }
      }
    }

    loadMap();

    return () => {
      mounted = false;
    };
  }, []);

  /* INTRO ANIMATION */

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".up-heading-animate",
        {
          y: 25,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".up-network-panel",
        {
          y: 25,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* DISTRICT SEARCH */

  const filteredDistricts = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return upDistricts;

    return upDistricts.filter(
      (district) =>
        district.name.toLowerCase().includes(query) ||
        district.division.toLowerCase().includes(query)
    );
  }, [search]);

  /* SELECT DISTRICT */

  const goToDistrict = (district) => {
    const index = upDistricts.findIndex(
      (item) => item.id === district.id
    );

    if (index < 0) return;

    setActiveIndex(index);
  };

  /* MAP DISTRICT SELECTION */

  const handleMapDistrictSelect = (name) => {
    const matched = upDistricts.find((district) =>
      matchDistrict(name, district.name)
    );

    if (matched) {
      goToDistrict(matched);
    }
  };

  /* DISTRICT DETAIL ANIMATION */

  useEffect(() => {
    if (!detailRef.current) return;

    gsap.fromTo(
      detailRef.current,
      {
        y: 12,
        opacity: 0.5,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        ease: "power2.out",
      }
    );
  }, [activeIndex]);

  /* DISTRICT NAVIGATION */

  const previousDistrict = () => {
    setActiveIndex((current) =>
      current === 0 ? upDistricts.length - 1 : current - 1
    );
  };

  const nextDistrict = () => {
    setActiveIndex((current) =>
      current === upDistricts.length - 1 ? 0 : current + 1
    );
  };

  return (
    <>
      <style>{`
        .district-insights-swiper .swiper-pagination {
          bottom: 0 !important;
        }

        .district-insights-swiper .swiper-pagination-bullet {
          width: 7px;
          height: 7px;
          background: #cbd5e1;
          opacity: 1;
          transition: all .25s ease;
        }

        .district-insights-swiper .swiper-pagination-bullet-active {
          width: 22px;
          border-radius: 999px;
          background: #2563eb;
        }
      `}</style>

      <section
        ref={sectionRef}
        id="uttar-pradesh-services"
        className="w-full overflow-hidden border-t border-ink/10 bg-cream py-16 font-sans text-ink sm:py-24"
      >
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">

          {/* INTRO */}

          <div ref={headingRef} className="mb-14">
            <div className="up-heading-animate mb-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-ink/5 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-ink" />

              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">
                Stack Flora • Uttar Pradesh Network
              </span>
            </div>

            <h2 className="up-heading-animate max-w-5xl text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-7xl">
              One Head Office.
              <span className="mt-2 block">
                75 Districts. One Digital Partner.
              </span>
            </h2>

            <p className="up-heading-animate mt-7 max-w-3xl text-base leading-8 text-ink/65 sm:text-lg">
              Stack Flora is headquartered in Lucknow, Uttar Pradesh.
              From our Lucknow office, we provide digital marketing,
              SEO, website development and e-commerce services to
              businesses across all 75 districts of Uttar Pradesh.
            </p>

            {/* SUMMARY CARDS */}

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Head Office",
                  value: "Lucknow",
                  note: "Uttar Pradesh, India",
                  icon: Building2,
                  color: "bg-ink",
                  bg: "from-ink/[.04]",
                },
                {
                  title: "Service Coverage",
                  value: "75 Districts",
                  note: "Across Uttar Pradesh",
                  icon: MapPinned,
                  color: "bg-ink",
                  bg: "from-ink/[.04]",
                },
                {
                  title: "Digital Services",
                  value: "5 Categories",
                  note: "Complete digital solutions",
                  icon: Globe,
                  color: "bg-ink",
                  bg: "from-ink/[.04]",
                },
                {
                  title: "Our Approach",
                  value: "One Partner",
                  note: "Your digital growth partner",
                  icon: UserRound,
                  color: "bg-ink",
                  bg: "from-ink/[.04]",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`up-heading-animate rounded-2xl border border-ink/5 bg-gradient-to-br ${item.bg} to-white p-5`}
                  >
                    <div className={`mb-4 inline-flex rounded-xl ${item.color} p-3 text-white`}>
                      <Icon size={22} />
                    </div>

                    <p className="text-xs font-semibold uppercase tracking-wider text-ink/80">
                      {item.title}
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-ink">
                      {item.value}
                    </h3>

                    <p className="mt-1 text-xs text-ink/65">
                      {item.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* OFFICE NOTICE */}

          <div className="up-network-panel mb-12 flex flex-col gap-4 rounded-3xl border border-ink/10 bg-gradient-to-r from-ink/[.04] via-white to-ink/[.04] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-ink p-3 text-white">
                <MapPin size={24} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-ink/80">
                  Our Registered Service Base
                </p>

                <h3 className="mt-1 text-xl font-bold text-ink sm:text-2xl">
                  Headquartered in Lucknow, Uttar Pradesh
                </h3>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/65">
                  Our head office is in Lucknow. Our digital services
                  are available to businesses throughout Uttar Pradesh.
                  Service coverage does not mean a physical office in
                  every district.
                </p>
              </div>
            </div>

            <a
              href={CONTACT_URL}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#363438]"
            >
              Contact Our Team
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* DISTRICT SEARCH */}

          <div className="up-network-panel mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.17em] text-ink/80">
                Explore Our Service Areas
              </p>

              <h3 className="mt-2 text-3xl font-bold tracking-tight text-ink">
                Find Your District
              </h3>

              <p className="mt-2 text-sm text-ink/65">
                Search, select or click a district directly on the map.
              </p>
            </div>

            <div className="flex h-12 w-full items-center gap-3 rounded-full border border-ink/10 bg-white px-5 shadow-sm sm:max-w-xs">
              <Search size={18} className="shrink-0 text-ink/40" />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search district..."
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink/40"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="text-ink/40 hover:text-ink"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* DISTRICT BUTTONS */}

          <div className="up-network-panel mb-10 rounded-2xl border border-ink/5 bg-ink/[.03] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-ink/80">
                Select Your District
              </p>

              <span className="text-xs font-semibold text-ink/55">
                {filteredDistricts.length} Results
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {filteredDistricts.length > 0 ? (
                filteredDistricts.map((district) => (
                  <button
                    key={district.id}
                    type="button"
                    onClick={() => goToDistrict(district)}
                    aria-pressed={activeDistrict.id === district.id}
                    className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition duration-200 ${
                      activeDistrict.id === district.id
                        ? "border-ink bg-ink text-white shadow-md shadow-ink/10"
                        : "border-ink/10 bg-white text-ink hover:border-ink hover:bg-ink/5"
                    }`}
                  >
                    {district.name}
                  </button>
                ))
              ) : (
                <p className="col-span-full p-3 text-sm text-ink/65">
                  No district found. Try another search.
                </p>
              )}
            </div>
          </div>

          {/* =================================================
              L-SHAPED MAP + DISTRICT DETAILS LAYOUT
          ================================================= */}

          <div className="up-network-panel grid items-start gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8">

            {/* LEFT COLUMN: MAP + SWIPER */}

            <div className="min-w-0 space-y-5">

              {/* INTERACTIVE MAP */}

              <div className="min-w-0 overflow-hidden rounded-[28px] border border-ink/10 bg-gradient-to-br from-ink/[.04] via-white to-ink/[.04] shadow-sm">
                <div className="relative">
                  <div className="absolute left-4 top-4 z-[500] rounded-full border border-ink/10 bg-white/95 px-4 py-2.5 text-xs font-bold text-ink shadow-sm sm:left-5 sm:top-5">
                    <MapPin size={14} className="mr-2 inline text-ink" />
                    Uttar Pradesh, India
                  </div>

                  <div className="absolute right-4 top-4 z-[500] rounded-full bg-ink/5 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-ink sm:right-5 sm:top-5">
                    75 Districts
                  </div>

                  <div className="h-[430px] sm:h-[500px]">
                    <DistrictMap
                      activeDistrict={activeDistrict.name}
                      geoData={geoData}
                      loading={mapLoading}
                      error={mapError}
                      onSelectDistrict={handleMapDistrictSelect}
                    />
                  </div>
                </div>

                {/* SELECTED DISTRICT INFO */}

                <div className="border-t border-ink/10 bg-white p-5 sm:p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/80">
                    Selected Service District
                  </p>

                  <div className="mt-2 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-bold text-ink">
                        {activeDistrict.name}
                      </h3>

                      <p className="mt-1 text-xs text-ink/65">
                        {activeDistrict.division} Division
                      </p>
                    </div>

                    <div className="rounded-2xl bg-ink/5 p-3 text-ink">
                      <MapPinned size={25} />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-ink/5 pt-4 text-xs text-ink/65">
                    <Building2 size={15} className="text-ink" />

                    <span>
                      Head Office:
                      <strong className="ml-1 text-ink">
                        Lucknow, UP
                      </strong>
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-6 text-ink/65">
                    Click any district on the map or choose a district
                    from the list to view its complete service details.
                  </p>
                </div>
              </div>

              {/* DISTRICT GROWTH SWIPER */}

              <div className="overflow-hidden rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_14px_40px_rgba(30,64,175,0.06)] sm:p-6">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                      District Growth Highlights
                    </p>

                    <h3 className="mt-1 text-xl font-bold text-ink sm:text-2xl">
                      Grow in {activeDistrict.name}
                    </h3>

                    <p className="mt-2 max-w-md text-xs leading-6 text-ink/55">
                      Explore the digital solutions available for
                      businesses in {activeDistrict.name}.
                    </p>
                  </div>

                  <div className="shrink-0 rounded-2xl bg-ink/5 p-3 text-ink">
                    <TrendingUp size={22} />
                  </div>
                </div>

                <Swiper
                  modules={[Autoplay, Pagination]}
                  spaceBetween={14}
                  slidesPerView={1}
                  loop
                  speed={650}
                  autoplay={{
                    delay: 3200,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }}
                  pagination={{ clickable: true }}
                  className="district-insights-swiper !pb-10"
                >
                  {districtServices.map((service) => {
                    const Icon = service.icon;

                    return (
                      <SwiperSlide key={`${activeDistrict.id}-${service.number}`}>
                        <div className="min-h-[205px] rounded-2xl border border-ink/5 bg-gradient-to-br from-ink/[.03] to-white p-5 sm:p-6">
                          <div className="flex items-start justify-between gap-3">
                            <div className={`rounded-xl p-3 ${service.color}`}>
                              <Icon size={22} />
                            </div>

                            <span className="text-xs font-bold tracking-widest text-ink/20">
                              {service.number} / 05
                            </span>
                          </div>

                          <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-ink">
                            {service.subtitle}
                          </p>

                          <h4 className="mt-1 text-lg font-bold text-ink">
                            {service.title}
                          </h4>

                          <p className="mt-2 text-sm leading-6 text-ink/65">
                            {service.description}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {service.features.slice(0, 3).map((feature) => (
                              <span
                                key={feature}
                                className="rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-ink/65 ring-1 ring-ink/5"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>

                <div className="mt-1 flex items-center gap-2 text-xs text-ink/55">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-ink" />
                  Services for {activeDistrict.name} • Auto-updating highlights
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: COMPLETE DISTRICT CONTENT */}

            <div
              ref={detailRef}
              className="min-w-0"
            >
              <article
                key={activeDistrict.id}
                className={`rounded-[28px] border border-ink/10 bg-gradient-to-br ${
                  activeIndex % 3 === 0
                    ? "from-ink/[.04] via-white to-ink/[.04]"
                    : activeIndex % 3 === 1
                      ? "from-ink/[.04] via-white to-pink-50"
                      : "from-ink/[.04] via-white to-fuchsia-50"
                } p-5 sm:p-7 lg:p-8`}
              >

                {/* DISTRICT HEADER */}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-ink shadow-sm">
                    District / {String(activeDistrict.id).padStart(2, "0")}
                  </span>

                  <span className="rounded-full border border-white bg-white/90 px-3 py-2 text-[10px] font-semibold text-ink">
                    {activeDistrict.division} Division
                  </span>
                </div>

                {/* INTRO */}

                <div className="mt-7">
                  <div className="inline-flex rounded-2xl bg-white p-3 text-ink shadow-sm">
                    <MapPin size={24} />
                  </div>

                  <h3 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                    {activeDistrict.name}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-ink/80">
                    Stack Flora provides digital marketing, Local SEO,
                    Google Ads, social media marketing, website
                    development and e-commerce solutions for businesses
                    in <strong>{activeDistrict.name}</strong>, Uttar Pradesh.
                    We help businesses strengthen their online presence,
                    reach potential customers and build their digital growth.
                  </p>
                </div>

                {/* SERVICE SUMMARY */}

                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white bg-white/80 p-4">
                    <div className="flex items-center gap-2 text-ink">
                      <BriefcaseBusiness size={17} />

                      <span className="text-[10px] font-bold uppercase tracking-wider text-ink/80">
                        Services
                      </span>
                    </div>

                    <p className="mt-2 text-2xl font-bold text-ink">
                      05
                    </p>

                    <p className="mt-1 text-[10px] text-ink/55">
                      Digital categories
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white bg-white/80 p-4">
                    <div className="flex items-center gap-2 text-ink">
                      <Target size={17} />

                      <span className="text-[10px] font-bold uppercase tracking-wider text-ink/80">
                        Focus
                      </span>
                    </div>

                    <p className="mt-2 text-xl font-bold text-ink">
                      Growth
                    </p>

                    <p className="mt-1 text-[10px] text-ink/55">
                      Business visibility
                    </p>
                  </div>
                </div>

                {/* ALL SERVICE CARDS */}

                <div className="mt-8">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-ink">
                        What We Offer
                      </p>

                      <h4 className="mt-1 text-xl font-bold text-ink">
                        Digital Services
                      </h4>
                    </div>

                    <CheckCircle2
                      size={21}
                      className="shrink-0 text-ink"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {districtServices.map((service) => (
                      <ServiceCard
                        key={service.title}
                        service={service}
                      />
                    ))}
                  </div>
                </div>

                {/* SERVICE HIGHLIGHTS */}

                <div className="mt-8 border-t border-ink/80 pt-6">
                  <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-ink">
                    Service Highlights
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "Local SEO",
                      "Google Business Profile",
                      "Google Ads",
                      "Meta Ads",
                      "Web Development",
                      "E-commerce",
                      "WordPress",
                      "Shopify",
                      "Lead Generation",
                      "Social Media Marketing",
                      "Content Marketing",
                      "PPC Campaigns",
                    ].map((keyword) => (
                      <span
                        key={keyword}
                        className="rounded-full border border-white bg-white px-3 py-2 text-xs font-medium text-ink/80"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}

                <div className="mt-8 rounded-2xl bg-gradient-to-r from-ink via-ink to-ink p-5 text-white sm:p-6">
                  <div className="flex items-center gap-2 text-ink/10">
                    <Earth size={18} strokeWidth={1.5} />

                    <span className="text-[10px] font-bold uppercase tracking-widest">
                      Let's Grow Together
                    </span>
                  </div>

                  <h4 className="mt-3 text-xl font-bold leading-snug sm:text-2xl">
                    Grow your business in {activeDistrict.name}.
                  </h4>

                  <p className="mt-3 text-xs leading-6 text-white/85">
                    Tell us about your business and goals. Our team can
                    help you explore the right digital services for your needs.
                  </p>

                  <a
                    href={`${CONTACT_URL}?district=${encodeURIComponent(
                      activeDistrict.name
                    )}`}
                    className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-bold text-ink shadow-lg transition hover:-translate-y-0.5 hover:bg-ink/5"
                  >
                    Get Services in {activeDistrict.name}
                    <ArrowUpRight size={18} />
                  </a>
                </div>

                <p className="mt-5 text-xs leading-6 text-ink/55">
                  Head office: Lucknow, Uttar Pradesh. Digital services
                  are available across the selected district.
                </p>
              </article>

              {/* DISTRICT NAVIGATION */}

              <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-ink/5 bg-white p-4 shadow-sm">
                <button
                  type="button"
                  onClick={previousDistrict}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/10 px-4 py-3 text-xs font-semibold text-ink transition hover:border-[#363438] hover:bg-ink/5"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                <div className="min-w-0 flex-1 text-center">
                  <p className="text-xs font-bold text-ink">
                    {String(activeIndex + 1).padStart(2, "0")} / 75
                  </p>

                  <div className="mx-auto mt-2 h-1.5 max-w-32 overflow-hidden rounded-full bg-ink/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-ink to-ink transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={nextDistrict}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#363438]"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* SERVICES OVERVIEW */}

          <div className="up-network-panel mt-20">
            <div className="mb-8 max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
                What We Do
              </p>

              <h3 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
                Digital solutions for growing businesses.
              </h3>

              <p className="mt-4 text-sm leading-7 text-ink/65">
                From our Lucknow head office, Stack Flora supports
                businesses throughout Uttar Pradesh with a complete
                range of digital services.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {districtServices.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="rounded-2xl border border-ink/5 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-ink/10 hover:shadow-lg"
                  >
                    <div className={`mb-4 inline-flex rounded-xl p-3 ${service.color}`}>
                      <Icon size={22} />
                    </div>

                    <h4 className="text-sm font-bold text-ink">
                      {service.title}
                    </h4>

                    <p className="mt-3 text-xs leading-6 text-ink/65">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* BOTTOM CTA */}

          <div className="up-network-panel mt-16 overflow-hidden rounded-[30px] bg-gradient-to-r from-ink via-ink to-ink p-8 text-white sm:p-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white">
                  <Earth size={48} strokeWidth={1.5} /> 
                  Stack Flora • Digital Growth Partner
                </div>

                <h3 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-5xl">
                  Your location should never limit your digital growth.
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/90">
                  Our head office is in Lucknow, and our digital
                  services are available across all 75 districts
                  of Uttar Pradesh. Tell us about your business
                  and growth goals.
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm text-white/90">
                  <MapPin size={17} />
                  Head Office: Lucknow, Uttar Pradesh
                </div>
              </div>

              <a
                href={CONTACT_URL}
                className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-ink transition hover:-translate-y-1 hover:bg-ink/5"
              >
                Talk to Stack Flora
                <ArrowUpRight size={19} />
              </a>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
