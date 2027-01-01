# Team Blog: how to add a post

1. Put the photo in `public/blog/` (WebP, about 1200x800, under ~200 KB). Example: `public/blog/my-first-post.webp`
2. Open `src/teamPosts.js` and copy the sample object. Fill: slug, title, date (YYYY-MM-DD), author, role, category, excerpt, image (`/blog/my-first-post.webp`), imageAlt, body (array of paragraphs).
3. Run `npm run build`, then `python3 scripts/verify_build.py` (must show FAILS=0).
4. Upload `dist/` to Hostinger. The post gets its own page, sitemap entry, schema, Markdown copy and llms.txt entry automatically.

The first post is a sample: replace it with a real one.

# Track visitors from ChatGPT / Claude / Perplexity (GA4)
The site sends a GA4 event `ai_referral` with parameter `ai_source`. To see it:
1. GA4 > Admin > Data display > Events: mark `ai_referral` as a key event (optional).
2. Admin > Custom definitions > Create custom dimension: scope Event, name "AI source", event parameter `ai_source`.
3. Admin > Data settings > Channel groups > create "AI Assistants" above Referral: Source matches regex
   `chatgpt|openai|claude|perplexity|gemini|copilot|deepseek|grok|mistral|poe|phind|you\.com|meta\.ai|kimi|qwen`
4. View: Reports > Acquisition > Traffic acquisition, or Explore by event `ai_referral` and dimension "AI source".
Caveat: some AI apps hide the referrer, those visits appear as Direct. Hostinger's "AI traffic" counts AI bots, not people.
