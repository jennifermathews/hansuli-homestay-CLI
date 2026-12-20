const SITE_URL = 'https://hansulihomestay.com';

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  '@id': `${SITE_URL}/#business`,
  name: 'Hansuli Homestay',
  alternateName: 'Hansuli Hotel & Homestay Sari Village',
  description:
    'Hansuli Homestay is a peaceful Himalayan retreat in Sari Village near Chopta, Ukhimath, Rudraprayag. Offering comfortable rooms, home-cooked Garhwali meals, and guided treks to Deoria Tal, Tungnath, and Chandrashila Peak. Family-run since 2015.',
  url: SITE_URL,
  telephone: ['+91-9410776813', '+91-8449217741'],
  email: 'hansulihomestay@gmail.com',
  foundingDate: '2015',
  image: [
    `${SITE_URL}/home/hero-background.jpg`,
    `${SITE_URL}/home/welcome.webp`,
    `${SITE_URL}/updated-logo.jpeg`,
  ],
  logo: `${SITE_URL}/updated-logo.jpeg`,
  priceRange: '1400-5500',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, UPI',
  checkinTime: '12:00',
  checkoutTime: '12:00',
  numberOfRooms: 9,
  starRating: {
    '@type': 'Rating',
    ratingValue: '4.8',
    bestRating: '5',
  },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Free Parking', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Free WiFi', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Room Service', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Restaurant', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Power Backup', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Hot Water (Geyser)', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Mountain View', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Trekking Arrangements', value: true },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Sari Village',
    addressLocality: 'Ukhimath',
    addressRegion: 'Uttarakhand',
    postalCode: '246469',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 30.5175393,
    longitude: 79.1336823,
  },
  areaServed: [
    { '@type': 'Place', name: 'Sari Village' },
    { '@type': 'Place', name: 'Chopta' },
    { '@type': 'Place', name: 'Ukhimath' },
    { '@type': 'Place', name: 'Rudraprayag' },
    { '@type': 'Place', name: 'Uttarakhand' },
  ],
  hasMap: 'https://maps.google.com/?cid=30.5175393,79.1336823',
  sameAs: [
    'https://www.instagram.com/hansuli_homestay/',
    'https://www.facebook.com/hansulihomestay',
  ],
  founder: [
    { '@type': 'Person', name: 'Lakhpat Singh', jobTitle: 'Founder' },
    { '@type': 'Person', name: 'Himanshu Negi', jobTitle: 'Co-Founder' },
  ],
  containsPlace: [
    {
      '@type': 'HotelRoom',
      name: 'Bulaq - Deluxe Room with Mountain View',
      description:
        'Deluxe room offering stunning mountain views with elegant decor and modern comforts at Hansuli Homestay, Sari Village.',
      occupancy: { '@type': 'QuantitativeValue', value: 2 },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: '3499',
        priceValidUntil: '2027-12-31',
      },
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'King Size Bed' },
        { '@type': 'LocationFeatureSpecification', name: 'Balcony' },
        { '@type': 'LocationFeatureSpecification', name: 'Mountain View' },
      ],
    },
    {
      '@type': 'HotelRoom',
      name: 'Nathuli - Deluxe Room with Balcony & Valley View',
      description:
        'Deluxe room with private balcony offering breathtaking valley views, perfect for couples at Hansuli Homestay near Deoria Tal.',
      occupancy: { '@type': 'QuantitativeValue', value: 2 },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: '3500',
        priceValidUntil: '2027-12-31',
      },
    },
    {
      '@type': 'HotelRoom',
      name: 'Gulband - Luxury Room with Attached Bathroom',
      description:
        'Spacious luxury room with attached bathroom for families at Hansuli Homestay, Sari Village, Ukhimath.',
      occupancy: { '@type': 'QuantitativeValue', value: 3 },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: '5000',
        priceValidUntil: '2027-12-31',
      },
    },
    {
      '@type': 'HotelRoom',
      name: 'Dhaguli - Luxury Room with Mountain View',
      description:
        'Luxury room with panoramic mountain views and premium amenities at Hansuli Homestay near Chopta.',
      occupancy: { '@type': 'QuantitativeValue', value: 3 },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: '5000',
        priceValidUntil: '2027-12-31',
      },
    },
    {
      '@type': 'HotelRoom',
      name: 'Fyoli - Homestay Room with Mountain View',
      description:
        'Cozy homestay room with mountain views for authentic Himalayan experience at Hansuli Homestay, Sari Village.',
      occupancy: { '@type': 'QuantitativeValue', value: 2 },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: '1400',
        priceValidUntil: '2027-12-31',
      },
    },
  ],
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Hansuli Homestay',
  url: SITE_URL,
  description:
    'Official website of Hansuli Homestay - hotel and homestay accommodation in Sari Village, Chopta, Ukhimath, Rudraprayag, Uttarakhand.',
  publisher: { '@id': `${SITE_URL}/#business` },
  inLanguage: ['en', 'hi'],
};

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export const restaurantSchema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Hansuli Homestay Mountain Kitchen',
  description:
    'In-house restaurant at Hansuli Homestay serving authentic Garhwali cuisine and home-cooked meals in Sari Village, Uttarakhand. Specialties include Aloo Paratha, Rajma, Buransh Juice, and Maggi.',
  url: `${SITE_URL}/restaurant`,
  servesCuisine: ['Garhwali', 'North Indian', 'Himalayan'],
  menu: `${SITE_URL}/restaurant`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Sari Village',
    addressLocality: 'Ukhimath',
    addressRegion: 'Uttarakhand',
    postalCode: '246469',
    addressCountry: 'IN',
  },
  parentOrganization: { '@id': `${SITE_URL}/#business` },
};

export function buildTrekSchema(trek: {
  name: string;
  description: string;
  duration: string;
  difficulty: string;
  altitude: string;
  price: number;
  image: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: trek.name,
    description: trek.description,
    touristType: ['Trekker', 'Adventure Traveler', 'Nature Lover'],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: trek.price.toString(),
      availability: 'https://schema.org/InStock',
    },
    provider: { '@id': `${SITE_URL}/#business` },
    image: trek.image.startsWith('http') ? trek.image : `${SITE_URL}${trek.image}`,
  };
}

export const attractionsSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Tourist Attractions Near Hansuli Homestay, Sari Village',
  description:
    'Popular tourist attractions and places to visit near Hansuli Homestay in Sari Village - Deoria Tal, Tungnath Temple, Chandrashila Peak, Chopta, Rohini Bugyal, Ukhimath, Kalimath, and Augustmuni.',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'TouristAttraction',
        name: 'Deoria Tal',
        description: 'A pristine high-altitude lake just 380m from Hansuli Homestay in Sari Village, famous for reflecting the Chaukhamba peaks.',
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'TouristAttraction',
        name: 'Tungnath Temple',
        description: 'The highest Shiva temple in the world at 3,680m, located 12km from Sari Village near Chopta.',
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'TouristAttraction',
        name: 'Chandrashila Peak',
        description: 'A summit at 4,000m offering 360-degree panoramic Himalayan views, 14km from Hansuli Homestay.',
      },
    },
    {
      '@type': 'ListItem',
      position: 4,
      item: {
        '@type': 'TouristAttraction',
        name: 'Chopta',
        description: 'Known as the Mini Switzerland of India, a scenic meadow and trekking base 8km from Sari Village.',
      },
    },
    {
      '@type': 'ListItem',
      position: 5,
      item: {
        '@type': 'TouristAttraction',
        name: 'Ukhimath',
        description: 'Ancient temple town and winter abode of Lord Kedarnath, 15km from Hansuli Homestay.',
      },
    },
  ],
};
