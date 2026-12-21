# VibeNest — Ready-to-Publish GitHub Pages Website

এই ফোল্ডারে আপনার **VibeNest** ওয়েবসাইটের সব ফাইল একদম রেডি করা আছে। GitHub-এ আপলোড করে মাত্র ২ মিনিটে সবার জন্য লাইভ করতে নিচের ধাপগুলো ফলো করুন:

## Files Included
- `index.html` — Main website (Hero, About, Visual Reel & Gallery, Community Lifestyle/Blog Feed, Projects, Contact)
- `privacy.html` — Privacy Policy page (Google AdSense এর জন্য জরুরি)
- `terms.html` — Terms of Use page

## How to Publish on GitHub Pages (Free)
1. **GitHub-এ লগইন করুন** (https://github.com) এবং **New repository** বাটনে ক্লিক করুন।
2. Repository-এর একটা নাম দিন (যেমন `vibenest`), **Public** সিলেক্ট করুন এবং **Create repository** চাপুন।
3. **uploading an existing file** লিংকে ক্লিক করে এই ফোল্ডারের সবগুলো ফাইল (`index.html`, `privacy.html`, `terms.html`, `README.md`) ড্র্যাগ-অ্যান্ড-ড্রপ করে আপলোড করুন।
4. নিচে **Commit changes** বাটনে ক্লিক করুন।
5. এরপর repository-এর **Settings → Pages** এ যান।
6. **Build and deployment → Source** এর নিচে **Deploy from a branch** রেখে Branch-এ `main` ও `/ (root)` সিলেক্ট করে **Save** চাপুন।
7. ১–২ মিনিট পর পেজ রিফ্রেশ করলেই আপনার নিজস্ব পাবলিক লিংক (`https://<your-username>.github.io/vibenest/`) পেয়ে যাবেন!

## Notes for Later
- **Contact Email:** `sebybag@gmail.com`
- **Live Multi-User Blog:** এই ফাইলটিতে ব্লগ পোস্ট ব্রাউজারেই সেভ হয়। সব ভিজিটরের পোস্ট একসাথে সবার ফোনে দেখাতে চাইলে ফ্রি **Firebase Firestore** বা **Supabase** কানেক্ট করে নিন।
- **Google AdSense:** সাইট লাইভ হয়ে নিয়মিত ভিজিটর এলে `index.html`-এর `<head>` সেকশনে আপনার AdSense কোড পেস্ট করে দিন এবং অ্যাড স্পেস স্লটগুলোতে ব্যানার কোড বসিয়ে দিন।

## আয়ের সেটআপ (Income Setup)
`index.html` খুলে `INCOME SETTINGS` (`const MONEY = {...}`) খুঁজুন এবং নিজের তথ্য বসান। যেটা ফাঁকা থাকবে, সেটা সাইটে দেখাবে না।

- `whatsapp` — WhatsApp বাটন (যেমন `919XXXXXXXXX`)
- `upiId` / `buyMeCoffee` — সাপোর্ট বাটন
- `amazonTag` — Amazon Associates ট্যাগ দিলে "Recommended" সেকশন চালু হবে
- `formEndpoint` — formspree.io-তে ফ্রি ফর্ম বানিয়ে লিংক বসান (না দিলে মেইল অ্যাপ খুলবে)
- `newsletterEndpoint` — সাবস্ক্রাইব বক্স চালু করে
- `adsensePublisher`, `adsenseSlot1`, `adsenseSlot2` — AdSense অনুমোদন পাওয়ার পর
- `ga4` — Google Analytics দিয়ে ভিজিটর গোনা

## Google-এ সাইট জমা দিন
`robots.txt` ও `sitemap.xml` আপলোড করুন, তারপর Google Search Console-এ সাইট যোগ করে sitemap জমা দিন।

## ফ্রি টুল
`photo-size-reducer.html` আপলোড করুন (index.html-এর সঙ্গে একই ফোল্ডারে)। AdSense পেলে ওই ফাইলের `const ADS` -এ publisher আর slot বসান।

## নতুন টুল
`tools.html`, `image-to-pdf.html`, `stylish-name.html`, `age-calculator.html`, `config.js` আপলোড করুন। AdSense পেলে শুধু `config.js`-এ publisher আর slot বসালেই সব টুল পেজে বিজ্ঞাপন চালু হবে।
