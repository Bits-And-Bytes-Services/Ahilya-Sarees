import homeHeroImg from '../assets/images/home-hero.jpg';
import heroLuxuryAtelierImg from '../assets/images/hero-luxury-atelier.jpg';
import heroRoyalArchImg from '../assets/images/hero-royal-arch.jpg';
import heroPanoramicArchImg from '../assets/images/hero-panoramic-arch.jpg';
import heroPose2Img from '../assets/images/hero-pose-2.jpg';
import heroPose3Img from '../assets/images/hero-pose-3.jpg';
import heroPose4Img from '../assets/images/hero-pose-4.jpg';
import trendingMandalaImg from '../assets/images/trending-mandala.png';
import testimonialFloralBgImg from '../assets/images/testimonial-floral-bg2.png';
import exclusiveOccasionImg from '../assets/images/exclusive-occasion.jpg';
import collectionsBannerImg from '../assets/images/collections-banner.jpg';
import paithaniMaroonImg from '../assets/images/paithani-maroon.jpg';
import banarasiWineImg from '../assets/images/banarasi-wine.jpg';
import brandStoryLoomImg from '../assets/images/brand-story-loom.jpg';
import chanderiRoseImg from '../assets/images/chanderi-rose.jpg';
import kanjivaramIvoryImg from '../assets/images/kanjivaram-ivory.jpg';
import palluZariDetailImg from '../assets/images/pallu-zari-detail.jpg';
import patolaEmeraldImg from '../assets/images/patola-emerald.jpg';
import tussarGoldImg from '../assets/images/tussar-gold.jpg';
import trendKanchiPattuImg from '../assets/images/trend-kanchi-pattu.png';
import trendBanarasiImg from '../assets/images/trend-banarasi.png';
import trendFancyImg from '../assets/images/trend-fancy.png';
import trendCottonImg from '../assets/images/trend-cotton.png';
import trendGeorgetteImg from '../assets/images/trend-georgette.png';
import trendPaithaniImg from '../assets/images/trend-paithani.png';
import collectionReshamModel from '../assets/images/callections/image.png';
import collectionReshamDetail from '../assets/images/callections/image2.png';
import collectionZariDetail from '../assets/images/callections/image3.png';
import collectionZariModel from '../assets/images/callections/image4.png';
import weaverPrabhakarImg from '../assets/images/weaver-prabhakar.jpg';
import weaverImranImg from '../assets/images/weaver-imran.jpg';
import weaverLakshmiImg from '../assets/images/weaver-lakshmi.jpg';
import newArrival1Img from '../assets/images/new-arrival-1.jpg';
import newArrival2Img from '../assets/images/new-arrival-2.jpg';
import newArrival3Img from '../assets/images/new-arrival-3.jpg';
import newArrival4Img from '../assets/images/new-arrival-4.jpg';
import newArrival5Img from '../assets/images/new-arrival-5.jpg';
import newArrival6Img from '../assets/images/new-arrival-6.jpg';
import newArrival7Img from '../assets/images/new-arrival-7.jpg';

export const TRENDING_CATEGORIES = [
  {
    name: 'Kanchi Pattu',
    to: '/shop-all?weave=Kanjivaram',
    image: trendKanchiPattuImg,
    alt: 'Model wearing lavender and gold Kanchi Pattu silk saree',
    bg: 'radial-gradient(circle at 50% 40%, #FFF9F3 0%, #EFE2EC 58%, #DFC6D8 100%)',
  },
  {
    name: 'Banarasi',
    to: '/shop-all?weave=Banarasi',
    image: trendBanarasiImg,
    alt: 'Model wearing coral pink and gold Banarasi silk saree',
    bg: 'radial-gradient(circle at 50% 40%, #FFF8F0 0%, #FAE2CF 58%, #E7BF9F 100%)',
  },
  {
    name: 'Fancy',
    to: '/shop-all?occasion=Festive',
    image: trendFancyImg,
    alt: 'Model wearing black floral embroidered designer fancy saree',
    bg: 'radial-gradient(circle at 50% 40%, #FFF8EA 0%, #ECD7B2 60%, #D5B37D 100%)',
  },
  {
    name: 'Cotton',
    to: '/shop-all?fabric=Chanderi',
    image: trendCottonImg,
    alt: 'Model wearing royal navy blue handloom cotton saree',
    bg: 'radial-gradient(circle at 50% 40%, #FFFBF2 0%, #F1E3C8 60%, #DEC39A 100%)',
  },
  {
    name: 'Georgette',
    to: '/shop-all?occasion=Everyday',
    image: trendGeorgetteImg,
    alt: 'Model wearing slate black and gold striped georgette saree',
    bg: 'radial-gradient(circle at 50% 40%, #FFF8EE 0%, #F2DBCA 60%, #DEBAA0 100%)',
  },
  {
    name: 'Paithani',
    to: '/shop-all?weave=Paithani',
    image: trendPaithaniImg,
    alt: 'Model wearing burnt saffron-maroon Paithani handloom silk saree with peacock pallu',
    bg: 'radial-gradient(circle at 50% 40%, #FFF9EE 0%, #F5E0BA 60%, #DFBD84 100%)',
  },
];

export const HERO_IMAGES = {
  homeHero: homeHeroImg,
  luxuryAtelier: heroLuxuryAtelierImg,
  royalArchHero: heroRoyalArchImg,
  panoramicArchHero: heroPanoramicArchImg,
  trendingMandala: trendingMandalaImg,
  testimonialFloralBg: testimonialFloralBgImg,
  exclusiveOccasion: exclusiveOccasionImg,
  brandStoryLoom: brandStoryLoomImg,
  collectionsBanner: collectionsBannerImg,
  wishlistEmpty: collectionsBannerImg,
};

export const HERO_SLIDES = [
  {
    src: heroPanoramicArchImg,
    alt: 'Seated royal profile in a burnt saffron-orange and gold zari Banarasi silk saree inside the palace arch',
  },
  {
    src: heroPose2Img,
    alt: 'Classic front-facing drape of a crimson-saffron Yeola Paithani silk saree with emerald peacock border',
  },
  {
    src: heroPose3Img,
    alt: 'Editorial hand-on-hip standing pose in a coral rose and antique gold Banarasi brocade saree',
  },
  {
    src: heroPose4Img,
    alt: 'Close-up bridal side-profile in an embroidered saffron and antique gold zari saree',
  },
];

export const ROYAL_SHOWCASE_CATEGORIES = [
  {
    name: 'Sarees',
    icon: 'auto_awesome',
    to: '/shop-all',
    image: heroRoyalArchImg,
    alt: 'Regal saffron and gold Banarasi silk saree in a palace arch',
  },
  {
    name: 'Paithani',
    icon: 'spa',
    to: '/shop-all?weave=Paithani',
    image: paithaniMaroonImg,
    alt: 'Pure Yeola Paithani mulberry silk saree',
  },
  {
    name: 'Banarasi',
    icon: 'diamond',
    to: '/shop-all?weave=Banarasi',
    image: banarasiWineImg,
    alt: 'Banarasi Katan silk gold brocade saree',
  },
  {
    name: 'Kanjivaram',
    icon: 'temple_hindu',
    to: '/shop-all?weave=Kanjivaram',
    image: kanjivaramIvoryImg,
    alt: 'Kanjivaram pure mulberry silk temple border saree',
  },
  {
    name: 'Chanderi',
    icon: 'filter_vintage',
    to: '/shop-all?fabric=Chanderi',
    image: chanderiRoseImg,
    alt: 'Lightweight Chanderi silk-cotton handloom saree',
  },
];

export const COLLECTIONS = [
  {
    id: 'paithani',
    name: 'Kalyani — Paithani',
    subtitle: 'The Royal Legacy of Paithan',
    origin: 'Paithan, Maharashtra',
    image: collectionZariModel,
    detail: collectionZariDetail,
    accent: '#2b0c10',
    alt: 'Kalyani Paithani pure mulberry silk saree with gold peacock zari border',
    tagline: 'A timeless heirloom for life’s auspicious beginnings.',
    points: [
      {
        label: 'THE ORIGIN',
        text: 'Paithani traces its roots to Paithan, Maharashtra — a historic weaving centre celebrated for royal patronage and timeless artistry.',
      },
      {
        label: 'THE WEAVE',
        text: 'Woven in lustrous pure silk with rich gold zari, iconic peacock motifs, and intricate floral craftsmanship.',
      },
      {
        label: 'WHY KALYANI?',
        text: 'Meaning auspicious and prosperous, it embodies Paithani as a cherished bridal saree and timeless family heirloom.',
      },
    ],
  },
  {
    id: 'kanjivaram',
    name: 'Salika — Kanjivaram',
    subtitle: 'The Weavers of Kanchipuram',
    origin: 'Kanchipuram, Tamil Nadu',
    image: collectionReshamDetail,
    detail: collectionReshamDetail,
    accent: '#2f2410',
    alt: 'Salika Kanjivaram pure mulberry silk saree with temple border',
    tagline: 'Where generations of weavers shape silk into art.',
    points: [
      {
        label: 'THE ORIGIN',
        text: 'Kanchipuram, Tamil Nadu, is a historic temple town renowned for its rich silk-weaving tradition and artistry.',
      },
      {
        label: 'THE WEAVE',
        text: 'Handwoven in pure mulberry silk with distinctive contrast borders, intricate zari, and multi-generational craftsmanship.',
      },
      {
        label: 'WHY SALIKA?',
        text: 'Chosen to honour the weavers of Kanchipuram — celebrating their skill, heritage, and living Kanjivaram tradition.',
      },
    ],
  },
  {
    id: 'banarasi',
    name: 'Kashika — Banarasi',
    subtitle: 'The Legacy of Banaras',
    origin: 'Varanasi, Uttar Pradesh',
    image: collectionZariDetail,
    detail: collectionZariModel,
    accent: '#2a0d0d',
    alt: 'Kashika Banarasi Katan silk saree with intricate gold floral brocade',
    tagline: 'The view from Kashi, inspired by the Ganga Aarti.',
    points: [
      {
        label: 'THE ORIGIN',
        text: 'Banaras has been an ancient centre of textile making, celebrated in early traditions and famed for silk brocades.',
      },
      {
        label: 'THE WEAVE',
        text: 'Prized for rich silk, intricate brocade work, fine zari detailing, and floral motifs inspired by Mughal-era artistry.',
      },
      {
        label: 'WHY KASHIKA?',
        text: 'Draws from the historical word Kāśika, associated with the fine cloth and garments of ancient Kāśi (Banaras).',
      },
    ],
  },
  {
    id: 'maheshwari',
    name: 'Narmada — Maheshwari',
    subtitle: 'The Legacy of Maheshwar',
    origin: 'Maheshwar, Madhya Pradesh',
    image: collectionReshamModel,
    detail: collectionReshamModel,
    accent: '#1a3833',
    alt: 'Narmada handloom Maheshwari silk-cotton saree',
    tagline: 'The view from Maheshwar, inspired by Narmada.',
    points: [
      {
        label: 'THE ORIGIN',
        text: 'Maheshwari sarees originate from Maheshwar, a historic town in Madhya Pradesh famed for its iconic handloom weave.',
      },
      {
        label: 'THE WEAVE',
        text: 'A lightweight, elegant handloom in cotton and silk, known for graceful borders, classic stripes, checks, and motifs.',
      },
      {
        label: 'WHY NARMADA?',
        text: 'Maheshwar rests on the sacred banks of the River Narmada — honouring this enduring bond between river and loom.',
      },
    ],
  },
  {
    id: 'patola',
    name: 'Padmini — Patola',
    subtitle: 'The Royal Heritage of Patan',
    origin: 'Patan, Gujarat',
    image: collectionZariModel,
    detail: collectionZariDetail,
    accent: '#4a1019',
    alt: 'Padmini Patan Patola silk saree with double-ikat motifs',
    tagline: 'A legacy of Gujarat, woven in timeless silk.',
    points: [
      {
        label: 'THE ORIGIN',
        text: 'Patan, Gujarat, flourished under the Solanki rulers where the Salvi Patola tradition earned royal patronage.',
      },
      {
        label: 'THE WEAVE',
        text: 'A masterful ikat weave known for symmetric motifs and lasting colours in Patan double ikat and Rajkot single ikat.',
      },
      {
        label: 'WHY PADMINI?',
        text: 'Inspired by Padma (the lotus), celebrating purity, grace, and the rare precision of Patan’s Patola legacy.',
      },
    ],
  },
  {
    id: 'kaushalya',
    name: 'Kaushalya — 4-State Silks',
    subtitle: 'Pan-India Heritage',
    origin: 'Maharashtra, UP, TN & North East',
    image: collectionReshamModel,
    detail: collectionZariModel,
    accent: '#3a241c',
    alt: 'Kaushalya curated silk sarees of four Indian states',
    tagline: 'Four weaving states, united in heirloom silk.',
    points: [
      {
        label: 'THE ORIGIN',
        text: 'Curated across four storied weaving states — spanning Maharashtra, Uttar Pradesh, Tamil Nadu, and the North East.',
      },
      {
        label: 'THE WEAVE',
        text: 'Signature regional silk weaves bringing together distinct loom traditions, contrast borders, and fine zari artistry.',
      },
      {
        label: 'WHY KAUSHALYA?',
        text: 'Named for mastery and craft, uniting India’s diverse living handloom heritage under one curated collection.',
      },
    ],
  },
];

export const SAREES = [
  {
    id: 'kasturi-maroon-paithani',
    name: 'Kasturi Maroon Paithani',
    fullName: 'Kasturi Maroon Paithani Silk Saree',
    fabric: 'Pure Mulberry Silk',
    fabricFilter: 'Mulberry Silk',
    weave: 'Paithani',
    color: 'Maroon',
    colorLabel: 'Royal Maroon',
    occasion: 'Bridal',
    origin: 'Handwoven in Yeola, Maharashtra',
    price: 8499,
    originalPrice: 10999,
    badge: 'Bestseller',
    stockStatus: 'In Stock',
    rating: 4.9,
    reviewsCount: 38,
    popularity: 98,
    isNew: false,
    description:
      'Handwoven on throw-shuttle pit looms in Yeola, this heirloom Paithani pairs deep royal maroon mulberry silk with traditional peacock muniya borders and a luminous gold zari pallu.',
    image: paithaniMaroonImg,
    gallery: [
      { label: 'Saree front view', src: paithaniMaroonImg },
      { label: 'Pallu zari close-up', src: palluZariDetailImg },
      { label: 'Gold weave detail', src: tussarGoldImg },
      { label: 'Handloom weaving detail', src: brandStoryLoomImg },
    ],
  },
  {
    id: 'noorani-wine-banarasi',
    name: 'Noorani Wine Banarasi',
    fullName: 'Noorani Wine Banarasi Katan Silk Saree',
    fabric: 'Banarasi Katan Silk',
    fabricFilter: 'Katan Silk',
    weave: 'Banarasi',
    color: 'Maroon',
    colorLabel: 'Wine Maroon',
    occasion: 'Bridal',
    origin: 'Handwoven in Varanasi',
    price: 12999,
    originalPrice: 15499,
    badge: 'Bestseller',
    stockStatus: 'Only 2 left',
    rating: 4.9,
    reviewsCount: 42,
    popularity: 99,
    isNew: false,
    description:
      'Woven over 18 days on a traditional pit loom in Varanasi, this pure Katan mulberry silk saree features an intricate floral kadhua zari jaal and a regal scalloped border. Includes a 0.85m unstitched brocade blouse piece.',
    image: banarasiWineImg,
    gallery: [
      { label: 'Saree front view', src: banarasiWineImg },
      { label: 'Pallu zari close-up', src: palluZariDetailImg },
      { label: 'Handloom craft view', src: brandStoryLoomImg },
      { label: 'Gold border fold detail', src: tussarGoldImg },
    ],
  },
  {
    id: 'swarna-ivory-kanjivaram',
    name: 'Swarna Ivory Kanjivaram',
    fullName: 'Swarna Ivory Kanjivaram Pure Silk Saree',
    fabric: 'Pure Kanchipuram Silk',
    fabricFilter: 'Kanchipuram Silk',
    weave: 'Kanjivaram',
    color: 'Ivory',
    colorLabel: 'Ivory & Cream',
    occasion: 'Puja',
    origin: 'Handwoven in Kanchipuram, Tamil Nadu',
    price: 14750,
    originalPrice: 17500,
    badge: 'Handloom',
    stockStatus: 'In Stock',
    rating: 4.9,
    reviewsCount: 31,
    popularity: 95,
    isNew: false,
    description:
      'Woven from three-ply mulberry silk using the revered korvai technique, this ivory and antique gold Kanjivaram brings ceremonial radiance to weddings and sacred pujas.',
    image: kanjivaramIvoryImg,
    gallery: [
      { label: 'Saree front view', src: kanjivaramIvoryImg },
      { label: 'Zari pallu detail', src: palluZariDetailImg },
      { label: 'Tussar gold weave', src: tussarGoldImg },
      { label: 'Handloom weaving detail', src: brandStoryLoomImg },
    ],
  },
  {
    id: 'gulab-rose-chanderi',
    name: 'Gulab Rose Chanderi',
    fullName: 'Gulab Rose Chanderi Silk Cotton Saree',
    fabric: 'Chanderi Silk Cotton',
    fabricFilter: 'Chanderi',
    weave: 'Chanderi',
    color: 'Maroon',
    colorLabel: 'Rose & Maroon',
    occasion: 'Everyday',
    origin: 'Handwoven in Chanderi, Madhya Pradesh',
    price: 5299,
    originalPrice: 6499,
    badge: 'Bestseller',
    stockStatus: 'In Stock',
    rating: 4.8,
    reviewsCount: 27,
    popularity: 92,
    isNew: false,
    description:
      'Airy Chanderi silk-cotton handloom finished with delicate zari selvedges and subtle floral butis for effortless daytime elegance.',
    image: chanderiRoseImg,
    gallery: [
      { label: 'Saree front view', src: chanderiRoseImg },
      { label: 'Ivory drape detail', src: kanjivaramIvoryImg },
    ],
  },
  {
    id: 'patan-emerald-patola',
    name: 'Patan Emerald Patola',
    fullName: 'Patan Emerald Patola Double Ikat Silk Saree',
    fabric: 'Double Ikat Pure Silk',
    fabricFilter: 'Mulberry Silk',
    weave: 'Patola',
    color: 'Emerald',
    colorLabel: 'Emerald Green',
    occasion: 'Festive',
    origin: 'Handwoven in Patan, Gujarat',
    price: 16499,
    originalPrice: 19999,
    badge: 'New Arrival',
    stockStatus: 'In Stock',
    rating: 5.0,
    reviewsCount: 19,
    popularity: 88,
    isNew: true,
    description:
      'Meticulously resist-dyed before weaving in the classic double-ikat Patola tradition, featuring geometric Navratna motifs in luminous emerald and antique gold.',
    image: patolaEmeraldImg,
    gallery: [
      { label: 'Saree front view', src: patolaEmeraldImg },
      { label: 'Handloom weaving view', src: brandStoryLoomImg },
    ],
  },
  {
    id: 'bhagalpuri-gold-tussar',
    name: 'Bhagalpuri Gold Tussar',
    fullName: 'Bhagalpuri Gold Tussar Handloom Silk Saree',
    fabric: 'Tussar Handloom Silk',
    fabricFilter: 'Tussar',
    weave: 'Everyday',
    color: 'Gold',
    colorLabel: 'Antique Gold',
    occasion: 'Festive',
    origin: 'Handwoven in Bhagalpur, Bihar',
    price: 6850,
    originalPrice: 8200,
    badge: 'Handloom',
    stockStatus: 'In Stock',
    rating: 4.8,
    reviewsCount: 22,
    popularity: 85,
    isNew: false,
    description:
      'Spun from natural wild Tussar cocoons in Bhagalpur, celebrating a rich raw silk texture paired with warm antique gold temple stripes.',
    image: tussarGoldImg,
    gallery: [
      { label: 'Saree front view', src: tussarGoldImg },
      { label: 'Pallu gold weave', src: palluZariDetailImg },
    ],
  },
  {
    id: 'yeola-peacock-paithani',
    name: 'Yeola Peacock Paithani',
    fullName: 'Yeola Peacock Paithani Mulberry Silk Saree',
    fabric: 'Pure Mulberry Silk',
    fabricFilter: 'Mulberry Silk',
    weave: 'Paithani',
    color: 'Gold',
    colorLabel: 'Antique Gold',
    occasion: 'Festive',
    origin: 'Handwoven in Yeola, Maharashtra',
    price: 11200,
    originalPrice: 13500,
    badge: 'Heirloom',
    stockStatus: 'In Stock',
    rating: 4.9,
    reviewsCount: 16,
    popularity: 90,
    isNew: true,
    description:
      'Featuring classic bangadi-mor (peacock in bangle) pallu motifs woven entirely by hand without mechanical jacquards.',
    image: paithaniMaroonImg,
    gallery: [
      { label: 'Saree front view', src: paithaniMaroonImg },
      { label: 'Zari weave detail', src: palluZariDetailImg },
    ],
  },
  {
    id: 'kashi-crimson-brocade',
    name: 'Kashi Crimson Brocade',
    fullName: 'Kashi Crimson Brocade Banarasi Silk Saree',
    fabric: 'Banarasi Katan Silk',
    fabricFilter: 'Katan Silk',
    weave: 'Banarasi',
    color: 'Maroon',
    colorLabel: 'Royal Maroon',
    occasion: 'Bridal',
    origin: 'Handwoven in Varanasi, Uttar Pradesh',
    price: 13499,
    originalPrice: 16000,
    badge: 'Bridal',
    stockStatus: 'In Stock',
    rating: 4.9,
    reviewsCount: 24,
    popularity: 93,
    isNew: true,
    description:
      'Regal bridal Banarasi Katan woven with dense gold shikargah and floral bel motifs across an auspicious crimson-maroon ground.',
    image: palluZariDetailImg,
    gallery: [
      { label: 'Saree front view', src: palluZariDetailImg },
      { label: 'Banarasi Katan weave', src: banarasiWineImg },
    ],
  },
  {
    id: 'malwa-ivory-chanderi',
    name: 'Malwa Ivory Chanderi',
    fullName: 'Malwa Ivory Chanderi Silk Cotton Saree',
    fabric: 'Chanderi Silk Cotton',
    fabricFilter: 'Chanderi',
    weave: 'Everyday',
    color: 'Ivory',
    colorLabel: 'Ivory & Cream',
    occasion: 'Everyday',
    origin: 'Handwoven in Chanderi, Madhya Pradesh',
    price: 4599,
    originalPrice: 5499,
    badge: 'Everyday',
    stockStatus: 'In Stock',
    rating: 4.7,
    reviewsCount: 18,
    popularity: 80,
    isNew: false,
    description:
      'Light-as-air ivory Chanderi silk-cotton bordered with whisper-thin gold zari, crafted for warm-weather grace and intimate gatherings.',
    image: kanjivaramIvoryImg,
    gallery: [
      { label: 'Saree front view', src: kanjivaramIvoryImg },
      { label: 'Rose Chanderi comparison', src: chanderiRoseImg },
    ],
  },
  {
    id: 'noorani-crimson-banarasi',
    name: 'Noorani Crimson Katan Banarasi',
    fullName: 'Noorani Crimson Katan Banarasi Silk Saree',
    fabric: 'Banarasi Katan Silk',
    fabricFilter: 'Katan Silk',
    weave: 'Banarasi',
    color: 'Maroon',
    colorLabel: 'Deep Crimson',
    occasion: 'Bridal',
    origin: 'Handwoven in Varanasi, Uttar Pradesh',
    price: 14999,
    originalPrice: 17999,
    badge: 'New Arrival',
    stockStatus: 'In Stock',
    rating: 4.9,
    reviewsCount: 14,
    popularity: 95,
    isNew: true,
    description:
      'Handwoven in Varanasi with pure mulberry Katan silk, this newly unveiled crimson Banarasi showcases antique gold zari kadhua floral jaals and a heritage Shikargah border. Includes a 0.85m unstitched brocade blouse piece.',
    image: newArrival1Img,
    gallery: [
      { label: 'Saree portrait view', src: newArrival1Img },
      { label: 'Pallu zari close-up', src: palluZariDetailImg },
      { label: 'Gold weave detail', src: tussarGoldImg },
      { label: 'Handloom weaving detail', src: brandStoryLoomImg },
    ],
  },
  {
    id: 'suvarna-peacock-paithani',
    name: 'Suvarna Peacock Paithani',
    fullName: 'Suvarna Peacock Yeola Paithani Silk Saree',
    fabric: 'Pure Mulberry Silk',
    fabricFilter: 'Mulberry Silk',
    weave: 'Paithani',
    color: 'Gold',
    colorLabel: 'Mustard Gold & Peacock',
    occasion: 'Festive',
    origin: 'Handwoven in Yeola, Maharashtra',
    price: 16499,
    originalPrice: 19500,
    badge: 'New Arrival',
    stockStatus: 'Only 2 left',
    rating: 5.0,
    reviewsCount: 11,
    popularity: 96,
    isNew: true,
    description:
      'Crafted on traditional throw-shuttle looms in Yeola, this luminous mustard-gold Paithani pairs peacock-emerald borders with hand-woven lotus and mor motifs across the zari pallu.',
    image: newArrival2Img,
    gallery: [
      { label: 'Saree portrait view', src: newArrival2Img },
      { label: 'Pallu zari close-up', src: palluZariDetailImg },
      { label: 'Gold weave detail', src: tussarGoldImg },
      { label: 'Handloom weaving detail', src: brandStoryLoomImg },
    ],
  },
  {
    id: 'meenakari-ivory-kanjivaram',
    name: 'Meenakari Ivory Kanjivaram',
    fullName: 'Meenakari Ivory Temple-Gold Kanjivaram Saree',
    fabric: 'Pure Kanchipuram Silk',
    fabricFilter: 'Kanjivaram Silk',
    weave: 'Kanjivaram',
    color: 'Ivory',
    colorLabel: 'Pure Ivory & Temple Gold',
    occasion: 'Bridal',
    origin: 'Handwoven in Kanchipuram, Tamil Nadu',
    price: 18250,
    originalPrice: 21500,
    badge: 'New Arrival',
    stockStatus: 'In Stock',
    rating: 4.9,
    reviewsCount: 9,
    popularity: 94,
    isNew: true,
    description:
      'Woven using the three-shuttle korvai technique in Kanchipuram, this heirloom ivory silk saree features rich temple-gold zari borders and crisp geometric rudraksha motifs.',
    image: newArrival3Img,
    gallery: [
      { label: 'Saree portrait view', src: newArrival3Img },
      { label: 'Pallu zari close-up', src: palluZariDetailImg },
      { label: 'Gold weave detail', src: tussarGoldImg },
      { label: 'Handloom weaving detail', src: brandStoryLoomImg },
    ],
  },
  {
    id: 'rajwadi-emerald-patola',
    name: 'Rajwadi Emerald Patan Patola',
    fullName: 'Rajwadi Emerald Double-Ikat Patan Patola Saree',
    fabric: 'Pure Patola Silk',
    fabricFilter: 'Mulberry Silk',
    weave: 'Patola',
    color: 'Emerald',
    colorLabel: 'Royal Emerald & Maroon',
    occasion: 'Festive',
    origin: 'Handwoven in Patan, Gujarat',
    price: 21500,
    originalPrice: 24999,
    badge: 'Limited Loom',
    stockStatus: 'Only 2 left',
    rating: 5.0,
    reviewsCount: 7,
    popularity: 97,
    isNew: true,
    description:
      'A collector-grade double-ikat Patan Patola woven over several weeks, uniting royal emerald green and maroon silk with precision elephant, navratna, and floral motifs framed in antique gold.',
    image: newArrival4Img,
    gallery: [
      { label: 'Saree portrait view', src: newArrival4Img },
      { label: 'Pallu zari close-up', src: palluZariDetailImg },
      { label: 'Gold weave detail', src: tussarGoldImg },
      { label: 'Handloom weaving detail', src: brandStoryLoomImg },
    ],
  },
  {
    id: 'shyam-black-banarasi',
    name: 'Shyam Black & Gold Banarasi',
    fullName: 'Shyam Black & Antique Gold Banarasi Silk Saree',
    fabric: 'Banarasi Katan Silk',
    fabricFilter: 'Katan Silk',
    weave: 'Banarasi',
    color: 'Black',
    colorLabel: 'Jet Black & Antique Gold',
    occasion: 'Festive',
    origin: 'Handwoven in Varanasi, Uttar Pradesh',
    price: 15999,
    originalPrice: 18999,
    badge: 'New Arrival',
    stockStatus: 'In Stock',
    rating: 4.9,
    reviewsCount: 16,
    popularity: 95,
    isNew: true,
    description:
      'A dramatic jet-black Katan silk Banarasi adorned with antique gold floral zari motifs and a handwoven paisley border for evening receptions.',
    image: newArrival5Img,
    gallery: [
      { label: 'Saree portrait view', src: newArrival5Img },
      { label: 'Pallu zari close-up', src: palluZariDetailImg },
      { label: 'Gold weave detail', src: tussarGoldImg },
      { label: 'Handloom weaving detail', src: brandStoryLoomImg },
    ],
  },
  {
    id: 'kesar-tangerine-paithani',
    name: 'Kesar Saffron & Pink Paithani',
    fullName: 'Kesar Tangerine Saffron Paithani Silk Saree',
    fabric: 'Pure Mulberry Silk',
    fabricFilter: 'Mulberry Silk',
    weave: 'Paithani',
    color: 'Gold',
    colorLabel: 'Saffron & Rani Pink',
    occasion: 'Bridal',
    origin: 'Handwoven in Yeola, Maharashtra',
    price: 17499,
    originalPrice: 20500,
    badge: 'New Arrival',
    stockStatus: 'Only 2 left',
    rating: 5.0,
    reviewsCount: 12,
    popularity: 96,
    isNew: true,
    description:
      'Vibrant burnt tangerine-saffron Yeola Paithani contrasted with a festive rani-pink border and hand-woven gold peacock pallu.',
    image: newArrival6Img,
    gallery: [
      { label: 'Saree portrait view', src: newArrival6Img },
      { label: 'Pallu zari close-up', src: palluZariDetailImg },
      { label: 'Gold weave detail', src: tussarGoldImg },
      { label: 'Handloom weaving detail', src: brandStoryLoomImg },
    ],
  },
  {
    id: 'mayuri-teal-kanjivaram',
    name: 'Mayuri Teal Emerald Kanjivaram',
    fullName: 'Mayuri Teal Emerald Brocade Kanjivaram Saree',
    fabric: 'Pure Kanchipuram Silk',
    fabricFilter: 'Kanjivaram Silk',
    weave: 'Kanjivaram',
    color: 'Emerald',
    colorLabel: 'Teal Emerald & Gold',
    occasion: 'Bridal',
    origin: 'Handwoven in Kanchipuram, Tamil Nadu',
    price: 19499,
    originalPrice: 22999,
    badge: 'New Arrival',
    stockStatus: 'In Stock',
    rating: 4.9,
    reviewsCount: 10,
    popularity: 95,
    isNew: true,
    description:
      'Rich teal-emerald korvai Kanjivaram silk woven with lustrous temple-gold zari brocade and heirloom checks.',
    image: newArrival7Img,
    gallery: [
      { label: 'Saree portrait view', src: newArrival7Img },
      { label: 'Pallu zari close-up', src: palluZariDetailImg },
      { label: 'Gold weave detail', src: tussarGoldImg },
      { label: 'Handloom weaving detail', src: brandStoryLoomImg },
    ],
  },
];

export const WEAVERS = [
  {
    name: 'Shri Prabhakar Kulkarni',
    location: 'Yeola, Maharashtra',
    bio: '38 years at the throw-shuttle loom, specializing in traditional peacock and lotus pallus.',
    image: weaverPrabhakarImg,
  },
  {
    name: 'Ustad Imran Ansari',
    location: 'Varanasi, Uttar Pradesh',
    bio: 'Third-generation kadhua brocade artisan weaving intricate Mughal floral jaals in Katan silk.',
    image: weaverImranImg,
  },
  {
    name: 'Smt. Lakshmi Sundaram',
    location: 'Kanchipuram, Tamil Nadu',
    bio: 'Master of the three-shuttle korvai technique, celebrated for temple-border Kanjivarams.',
    image: weaverLakshmiImg,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'My daughter wore the Kasturi Maroon Paithani for her wedding pheras. Knowing the exact weaver family in Yeola who crafted it made the heirloom even more meaningful.',
    author: 'Vasudha Joshi, Pune',
    saree: 'Kasturi Maroon Paithani',
  },
  {
    quote:
      'The Noorani Wine Banarasi drapes like liquid silk. The zari sheen is understated and regal—nothing like mass-produced powerloom imitations.',
    author: 'Ananya Deshmukh, Mumbai',
    saree: 'Noorani Wine Banarasi',
  },
  {
    quote:
      'I ordered three Chanderi everyday sarees for work and festive pujas. Each arrived in a breathable muslin bag with crisp finishing.',
    author: 'Kavita Krishnan, Bengaluru',
    saree: 'Gulab Rose Chanderi',
  },
  {
    quote:
      'The Swarna Ivory Kanjivaram has such luminous three-ply silk weight and authentic temple borders. Everyone at the muhurtham asked where I found it.',
    author: 'Meenakshi Iyer, Chennai',
    saree: 'Swarna Ivory Kanjivaram',
  },
  {
    quote:
      'The Patan Emerald Patola feels like wearable museum art—balanced ikat geometry on both sides and effortless fall through a full Diwali evening.',
    author: 'Rhea Patel, Ahmedabad',
    saree: 'Patan Emerald Patola',
  },
];

export const INITIAL_ORDERS = [
  {
    id: '#AHY-7841',
    sareeId: 'kasturi-maroon-paithani',
    name: 'Kasturi Maroon Paithani',
    date: '18 Nov 2026',
    price: 8499,
    status: 'Delivered',
    trackingText: 'Delivered on 22 Nov 2026',
    image: paithaniMaroonImg,
  },
  {
    id: '#AHY-8310',
    sareeId: 'noorani-wine-banarasi',
    name: 'Noorani Wine Banarasi',
    date: '06 Dec 2026',
    price: 12999,
    status: 'Shipped',
    trackingText: 'In Transit • Mumbai Hub',
    image: banarasiWineImg,
  },
  {
    id: '#AHY-8492',
    sareeId: 'swarna-ivory-kanjivaram',
    name: 'Swarna Ivory Kanjivaram',
    date: '09 Dec 2026',
    price: 14750,
    status: 'Processing',
    trackingText: 'Quality Check at Studio',
    image: kanjivaramIvoryImg,
  },
];

export const INITIAL_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Home',
    isDefault: true,
    fullName: 'Ananya Deshmukh',
    address: '402, Heritage Residency, Linking Road, Bandra West, Mumbai 400050',
    phone: '+91 98201 44512',
  },
  {
    id: 'addr-2',
    label: 'Pune Residence',
    isDefault: false,
    fullName: 'Ananya Deshmukh',
    address: '14, Prabhat Road, Deccan Gymkhana, Pune, Maharashtra 411004',
    phone: '+91 98201 44512',
  },
];

export function formatINR(amount) {
  return '₹' + Number(amount || 0).toLocaleString('en-IN');
}
