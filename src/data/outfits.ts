import { Outfit, Review } from '../types';

export const OUTFITS_DATA: Outfit[] = [
  {
    id: 'outfit-1',
    title: 'Mahnoor Crimson Royal Zardozi Bridal Lehenga',
    category: 'Bridal Wear',
    availableForRent: true,
    availableForBuy: true,
    isFeatured: true,
    isTrending: true,
    rating: 4.95,
    reviewsCount: 28,
    image: '/src/assets/images/bridal_wear_hero_1785321030512.jpg',
    galleryImages: [
      '/src/assets/images/bridal_wear_hero_1785321030512.jpg',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'An iconic hand-embellished crimson red bridal lehenga adorned with deep gold zardozi, dabka, tilla, and mukesh work. Comes with a heavy hand-embroidered veil dupatta and matching potli bag.',
    availableSizes: ['XS', 'S', 'M', 'L', 'Custom'],
    colors: ['Red', 'Maroon', 'Gold'],
    details: {
      fabric: 'Pure Raw Silk & Net Dupatta',
      workType: 'Zardozi, Dabka, Cut-dana & Metallic Sequins',
      piecesIncluded: ['Heavy Blouse/Shirt', 'Flared Lehenga', 'Bridal Net Dupatta', 'Matching Embellished Potli'],
      color: 'Deep Crimson & Antique Gold',
      condition: 'Pristine',
      retailPrice: 320000,
      rentPrices: {
        '3_days': 28000,
        '5_days': 36000,
        '7_days': 42000
      },
      buyPrice: 245000,
      securityDeposit: 15000,
      designer: 'Wear & Share Heritage Couture'
    }
  },
  {
    id: 'outfit-2',
    title: 'Emerald Luxe Velvet Royal Party Maxi',
    category: 'Party Wear',
    availableForRent: true,
    availableForBuy: true,
    isFeatured: true,
    isTrending: true,
    rating: 4.9,
    reviewsCount: 34,
    image: '/src/assets/images/party_wear_banner_1785321046405.jpg',
    galleryImages: [
      '/src/assets/images/party_wear_banner_1785321046405.jpg',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Breathtaking deep emerald velvet maxi floor-length gown featuring antique silver tilla embroidery on neckline, sleeves, and flared border. Styled with a crisp raw silk trouser.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: ['Emerald Green', 'Silver'],
    details: {
      fabric: 'Micro-Velvet & Heavy Organza Dupatta',
      workType: 'Silver Tilla, Zari & Pearl Accents',
      piecesIncluded: ['Velvet Maxi Gown', 'Organza Dupatta', 'Raw Silk Pants'],
      color: 'Emerald Green',
      condition: 'Brand New',
      retailPrice: 145000,
      rentPrices: {
        '3_days': 14000,
        '5_days': 18500,
        '7_days': 22000
      },
      buyPrice: 115000,
      securityDeposit: 8000,
      designer: 'Velvet Royal Collection'
    }
  },
  {
    id: 'outfit-3',
    title: 'Gulrukh Blush Pink Organza Angrakha Set',
    category: 'Formal & Semi-Formals',
    availableForRent: true,
    availableForBuy: true,
    isFeatured: true,
    isTrending: false,
    rating: 4.88,
    reviewsCount: 19,
    image: '/src/assets/images/formal_wear_banner_1785321062364.jpg',
    galleryImages: [
      '/src/assets/images/formal_wear_banner_1785321062364.jpg',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Ethereal blush pink organza angrakha shirt detailed with hand-rendered floral silk threadwork, freshwater pearls, and delicate tassels. Paired with a crushed silk sharara.',
    availableSizes: ['XS', 'S', 'M', 'L', 'Custom'],
    colors: ['Blush Pink', 'Pastel Pink'],
    details: {
      fabric: 'Pure Organza & Silk Crushed Sharara',
      workType: 'Resham Floral Embroidery & Pearl Handwork',
      piecesIncluded: ['Angrakha Shirt', 'Crushed Sharara', 'Hand-embroidered Dupatta'],
      color: 'Blush Pink',
      condition: 'Pristine',
      retailPrice: 95000,
      rentPrices: {
        '3_days': 9500,
        '5_days': 12500,
        '7_days': 15000
      },
      buyPrice: 78000,
      securityDeposit: 5000,
      designer: 'Wear & Share Formals'
    }
  },
  {
    id: 'outfit-4',
    title: 'Shahi Golden Champagne Peshwas & Gharara',
    category: 'Bridal Wear',
    availableForRent: true,
    availableForBuy: true,
    isFeatured: true,
    isTrending: true,
    rating: 4.97,
    reviewsCount: 42,
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000',
    galleryImages: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Regal champagne gold peshwas jacket with intricate antique gota, marori work, and sequins. Paired with a voluminous brocade gharara for Barat or Valima brides.',
    availableSizes: ['XS', 'S', 'M', 'L', 'Custom'],
    colors: ['Gold', 'Champagne', 'Ivory'],
    details: {
      fabric: 'Metallic Tissue & Jamawar Brocade',
      workType: 'Gota Kinari, Marori & Cut-dana',
      piecesIncluded: ['Long Peshwas Gown', 'Brocade Gharara', 'Tulle Dupatta'],
      color: 'Champagne Gold',
      condition: 'Pristine',
      retailPrice: 280000,
      rentPrices: {
        '3_days': 25000,
        '5_days': 32000,
        '7_days': 38000
      },
      buyPrice: 210000,
      securityDeposit: 12000,
      designer: 'Imperial Bridal Studio'
    }
  },
  {
    id: 'outfit-5',
    title: 'Nilofer Sapphire Raw Silk Kurta & Farshi Gharara',
    category: 'Party Wear',
    availableForRent: true,
    availableForBuy: true,
    isFeatured: false,
    isTrending: true,
    rating: 4.92,
    reviewsCount: 16,
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=1000',
    galleryImages: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Deep sapphire blue raw silk shirt featuring gold zari geometric borders and gotta patti accents. Styled with a regal farshi gharara and organza mukesh dupatta.',
    availableSizes: ['S', 'M', 'L'],
    colors: ['Sapphire Blue', 'Gold'],
    details: {
      fabric: '80g Raw Silk & Mukesh Net',
      workType: 'Gold Zari & Gotta Patti Handwork',
      piecesIncluded: ['Raw Silk Kurta', 'Farshi Gharara', 'Mukesh Net Dupatta'],
      color: 'Sapphire Blue',
      condition: 'Like New',
      retailPrice: 120000,
      rentPrices: {
        '3_days': 11500,
        '5_days': 15000,
        '7_days': 18000
      },
      buyPrice: 92000,
      securityDeposit: 6000,
      designer: 'Wear & Share Party Luxe'
    }
  },
  {
    id: 'outfit-6',
    title: 'Noor-e-Jehan Plum Embellished Anarkali',
    category: 'Party Wear',
    availableForRent: true,
    availableForBuy: true,
    isFeatured: false,
    isTrending: false,
    rating: 4.85,
    reviewsCount: 21,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000',
    galleryImages: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'A romantic plum shade Anarkali kalidar flared frock with dense kora and tilla handwork on bodice and sleeve cuffs. Complemented by a contrasting gold dupatta.',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Plum', 'Purple', 'Gold'],
    details: {
      fabric: 'Pure Chiffon & Silk Lining',
      workType: 'Kora, Tilla & Sequin Embellishment',
      piecesIncluded: ['Kalidar Anarkali Frock', 'Churidar Pajama', 'Contrasting Dupatta'],
      color: 'Deep Plum',
      condition: 'Pristine',
      retailPrice: 110000,
      rentPrices: {
        '3_days': 10500,
        '5_days': 14000,
        '7_days': 16500
      },
      buyPrice: 85000,
      securityDeposit: 5500,
      designer: 'Heritage Anarkali Atelier'
    }
  },
  {
    id: 'outfit-7',
    title: 'Aira Pearl Ivory Silk Formal Straight Set',
    category: 'Formal & Semi-Formals',
    availableForRent: true,
    availableForBuy: true,
    isFeatured: true,
    isTrending: false,
    rating: 4.9,
    reviewsCount: 15,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000',
    galleryImages: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Minimalist luxury at its finest — pristine ivory silk straight tunic featuring subtle self-embroidery, mother of pearl buttons, and sleek cigarette pants.',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    colors: ['Ivory', 'White', 'Pearl'],
    details: {
      fabric: 'Korean Raw Silk',
      workType: 'Self Embroidered Lace & Pearl Buttons',
      piecesIncluded: ['Ivory Silk Shirt', 'Straight Trousers', 'Chiffon Border Dupatta'],
      color: 'Pearl Ivory',
      condition: 'Brand New',
      retailPrice: 75000,
      rentPrices: {
        '3_days': 7500,
        '5_days': 9800,
        '7_days': 11500
      },
      buyPrice: 59000,
      securityDeposit: 4000,
      designer: 'Wear & Share Formals'
    }
  },
  {
    id: 'outfit-8',
    title: 'Zahra Rose Gold Barat Grand Bridal Lehenga',
    category: 'Bridal Wear',
    availableForRent: true,
    availableForBuy: true,
    isFeatured: true,
    isTrending: true,
    rating: 5.0,
    reviewsCount: 38,
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000',
    galleryImages: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'A showstopping rose gold and peach regal bridal lehenga ensemble decorated with SWAROVSKI crystal work, micro pearls, and intricate zardozi motifs.',
    availableSizes: ['S', 'M', 'L', 'Custom'],
    colors: ['Rose Gold', 'Peach', 'Pink'],
    details: {
      fabric: 'Handloom Tissue Silk & Net',
      workType: 'Swarovski Crystals, Micro Pearls & Zardozi',
      piecesIncluded: ['Heavy Blouse', '18-Kalidar Lehenga', 'Two Bridal Dupattas', 'Handmade Potli'],
      color: 'Rose Gold & Peach',
      condition: 'Pristine',
      retailPrice: 380000,
      rentPrices: {
        '3_days': 32000,
        '5_days': 40000,
        '7_days': 48000
      },
      buyPrice: 295000,
      securityDeposit: 20000,
      designer: 'Wear & Share Royal Bridal'
    }
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    author: 'Ayesha Khan',
    city: 'Karachi',
    rating: 5,
    comment: 'Rented the Mahnoor Crimson Lehenga for my sister\'s Barat. The outfit arrived neatly packed, pristine clean, and fit like it was tailored just for me! Saved over 2 Lacs rupees!',
    date: '2 weeks ago',
    outfitName: 'Mahnoor Crimson Royal Zardozi Bridal Lehenga'
  },
  {
    id: 'rev-2',
    author: 'Maham Tariq',
    city: 'Lahore',
    rating: 5,
    comment: 'Wear & Share is a lifesaver for wedding season! I rented the Emerald Velvet Maxi and received so many compliments. Highly professional customer service on WhatsApp.',
    date: '1 month ago',
    outfitName: 'Emerald Luxe Velvet Royal Party Maxi'
  },
  {
    id: 'rev-3',
    author: 'Zainab Siddiqui',
    city: 'Islamabad',
    rating: 5,
    comment: 'Buying high-end formals for every wedding gets so expensive. Renting from Wear & Share was completely seamless. Delivery and pickup were right on time.',
    date: '3 weeks ago',
    outfitName: 'Shahi Golden Champagne Peshwas'
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600',
    handle: '@wear_share.pk',
    likes: '1.2k',
    caption: 'Stunning bride @hira_ali glowing in our Mahnoor Crimson Bridal on her big day! ✨ 👗 Rent & Buy available.'
  },
  {
    id: 'ig-2',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600',
    handle: '@wear_share.pk',
    likes: '890',
    caption: 'Velvet season in full glam 💫 Emerald Royal Maxi available for 3-day & 5-day rentals.'
  },
  {
    id: 'ig-3',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600',
    handle: '@wear_share.pk',
    likes: '2.4k',
    caption: 'Champagne gold dreams 🥂 Where luxury fashion meets convenience. Book your dates now!'
  },
  {
    id: 'ig-4',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=600',
    handle: '@wear_share.pk',
    likes: '1.5k',
    caption: 'Spotted: @alina_vibe turning heads in Sapphire Raw Silk Farshi Gharara 💙'
  }
];
