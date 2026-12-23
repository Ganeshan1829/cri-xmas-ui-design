import { LIVE_ORIGIN } from './products';

export const ASSETS = {
  logo: `${LIVE_ORIGIN}/assets/logo-nav-v4.webp`,
  logoOnLight: `${LIVE_ORIGIN}/assets/logo-full-v3.webp`,
  logoFooter: `${LIVE_ORIGIN}/assets/logo-footer-v2.webp`,
  fssaiLogo: `${LIVE_ORIGIN}/assets/fssai-logo-v2.webp`,
  heroVideoHD: `${LIVE_ORIGIN}/assets/hero-v5.mp4`,
  heroVideo: `${LIVE_ORIGIN}/assets/hero-md-v2.mp4`,
  wheatLeft: `${LIVE_ORIGIN}/assets/decor/wheat-left-v2.webp`,
  wheatRight: `${LIVE_ORIGIN}/assets/decor/rice-stalks-v2.webp`,
  contestLogo: `${LIVE_ORIGIN}/assets/contest-nav-logo-v2.webp`,
  prabhu: `${LIVE_ORIGIN}/assets/celebs/prabhu-v2.webp`,
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/rice-products' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Infrastructure', to: '/infrastructure' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact-us' },
  { label: 'Track Order', to: '/track-order' },
];

export const HERO_DATA = {
  tagline: 'South India’s No. 1 Non-Basmati Rice Manufacturer',
  h1: 'Premium Ponni & Idli Rice from Erode',
  intro:
    'For over 75 years, Chennai Rice Industries has combined generations of milling expertise with modern technology to bring quality Ponni rice, Idli rice, and premium rice varieties to tables across India.',
  ctas: [
    { label: 'Shop Chennai Rice', to: '/rice-products', primary: true },
    { label: 'Bulk & Distributor Enquiry', to: '/bulk-order' },
  ],
  estd: '1950s',
};

export const WHY_TRUST_TITLE = 'Why Tamil Homes Trust Chennai Rice?';

export const WHY_TRUST_ITEMS = [
  {
    icon: 'sourced',
    label: ['Carefully', 'Sourced'],
    text: 'Paddy procured from five states and kept separate and traceable from purchase to storage.',
  },
  {
    icon: 'processed',
    label: ['Hygienically', 'Processed'],
    text: 'Fully automated milling at our Erode facility, untouched by hand from paddy to pack.',
  },
  {
    icon: 'quality',
    label: ['Premium', 'Quality'],
    text: 'Moisture, purity and grain condition checked at intake, during processing and before dispatch.',
  },
  {
    icon: 'grains',
    label: ['Uniform', 'Grains'],
    text: 'Graded and colour sorted so every grain looks and cooks the same.',
  },
  {
    icon: 'polish',
    label: ['No Artificial', 'Polish'],
    text: 'Rice the way it should be, with nothing added to make it shine.',
  },
  {
    icon: 'aroma',
    label: ['Rich in Taste', '& Aroma'],
    text: 'Stored with care in monitored silos so every meal keeps its natural taste and aroma.',
  },
];

export const AMBASSADOR = {
  label: 'Brand Ambassador',
  title: 'Trusted by the Best',
  blurb:
    'Actor Prabhu, our brand ambassador, trusts Chennai Rice for its purity, quality and tradition in every grain.',
  name: 'Prabhu',
  heading: 'Actor Prabhu, Brand Ambassador of Chennai Rice',
  quote: 'Good food begins with good rice. Chennai Rice has earned its place at our family table.',
  image: ASSETS.prabhu,
};

export const BULK_BANNER = {
  title: 'Looking for Reliable Bulk Rice Suppliers in Tamil Nadu?',
  text: 'Chennai Rice Industries, a trusted rice manufacturer in Erode with over 75 years of expertise, supplies quality rice to wholesalers, distributors, retailers, hotels and institutional buyers. Contact us for bulk rice orders, wholesale supply and distributor opportunities.',
  button: 'Enquire About Bulk Orders',
};

export const FAQS = [
  {
    q: 'Why Choose Chennai Rice?',
    a: 'Chennai Rice combines modern rice milling technology, advanced grain sorting and quality checks to maintain consistent rice quality. From Ponni Rice to Kitchidi Ponni Rice, our products are carefully processed to meet the everyday cooking needs of South Indian households.',
  },
  {
    q: 'Which Chennai Rice Is Best for Everyday Cooking?',
    a: 'Special Rajabhogam Rice and Kitchidi Ponni Rice are among our most purchased rice varieties at Chennai Rice Industries. Popular among customers for everyday South Indian cooking, both varieties are preferred for daily lunch, dinner and traditional Tamil meals.',
  },
  {
    q: 'Can I Buy Chennai Rice Online?',
    a: 'Yes! You can buy Chennai Rice online through our official website or order directly on WhatsApp at 70666 46667. Explore our range of Ponni Rice, Kitchidi Ponni Rice and Special Rajabhogam Rice, and choose the right variety for your home.',
  },
  {
    q: 'What Is Ponni Rice?',
    a: 'Ponni Rice is a popular rice variety in Tamil Nadu, widely used for traditional South Indian cooking. Known for its versatility, it is commonly served with sambar, rasam and traditional Tamil meals. Chennai Rice offers Ponni Rice varieties, including Kitchidi Ponni Rice, for families looking for quality rice for daily cooking.',
  },
  {
    q: 'What Is the Difference Between Aged Rice and Regular Rice?',
    a: 'Aged rice is stored under controlled conditions before milling or sale, allowing its cooking properties to change over time. Compared with newly harvested rice, aged rice often cooks into firmer, more separate grains, depending on the variety. Chennai Rice offers premium aged rice varieties for customers who prefer this texture in their everyday meals.',
  },
  {
    q: 'Does Chennai Rice Supply Rice for Wholesale and Bulk Orders?',
    a: 'Yes. Chennai Rice Industries supplies rice for wholesale and bulk orders to distributors, retailers, hotels, restaurants and institutional buyers. As a rice manufacturer based in Erode, Tamil Nadu, we offer multiple rice varieties and packaging options to meet different business requirements. Contact our team for bulk rice pricing, wholesale enquiries and distributor opportunities.',
  },
];

export const FOOTER_DATA = {
  columns: [
    {
      head: 'Our Rice',
      links: [
        { label: 'All Products', to: '/rice-products' },
        { label: 'Bulk Order', to: '/bulk-order' },
        { label: 'Wishlist', to: '/wishlist' },
      ],
    },
    {
      head: 'Company',
      links: [
        { label: 'About Us', to: '/about-us' },
        { label: 'Infrastructure', to: '/infrastructure' },
        { label: 'Blogs', to: '/blog' },
        { label: 'Contact Us', to: '/contact-us' },
      ],
    },
    {
      head: 'Support',
      links: [
        { label: 'FAQs', to: '/#faqs' },
        { label: 'Track Order', to: '/track-order' },
        { label: 'Shopping Cart', to: '/cart' },
      ],
    },
  ],
  social: [
    { key: 'instagram', label: 'Chennai Rice Industries on Instagram', href: 'https://www.instagram.com/chennairiceindustries' },
    { key: 'facebook', label: 'Chennai Rice Industries on Facebook', href: 'https://www.facebook.com/profile.php?id=61593389732476&sk=about' },
    { key: 'linkedin', label: 'Chennai Rice Industries on LinkedIn', href: 'https://www.linkedin.com/company/chennai-rice-industries/' },
    { key: 'youtube', label: 'Chennai Rice Industries on YouTube', href: 'https://www.youtube.com/@Chennairiceindustries' },
  ],
  phone: '+91 70666 46667',
  fssai: '12415007000253',
  email: 'support@chennairiceindustries.com',
  address: [
    'SF No. 116/1,2,4-B, N. Thayirpalayam Village,',
    'Nasiyanur, Gangapuram Post,',
    'Erode, Tamil Nadu – 638102',
  ],
  mapsProfile: 'https://share.google/W8gy3NAFUbgfYHrdC',
  company: 'Chennai Rice – Chennai Rice Industries India Private Limited',
  gstin: '33AAFCC1691K1ZM',
};
