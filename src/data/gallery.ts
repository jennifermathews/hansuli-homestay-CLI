export interface GalleryImage {
  id: string;
  url: string;
  category: 'property' | 'views' | 'food' | 'trekking';
  alt: { en: string; hi: string };
}

export const galleryImages: GalleryImage[] = [
  {
    id: '1',
    url: '/rooms-iamges-repos/DhaguliLuxury_Roomwith_MountainView/WhatsApp_Image_2026-02-13_at_17.15.24.jpeg',
    category: 'property',
    alt: { en: 'Dhaguli Luxury Room with Mountain View', hi: 'धागुली लक्ज़री कमरा पहाड़ी दृश्य के साथ' },
  },
  {
    id: '2',
    url: '/nearby-attractions/ChandrashilaPeak.webp',
    category: 'views',
    alt: { en: 'Chandrashila Peak', hi: 'चंद्रशिला शिखर' },
  },
  {
    id: '3',
    url: '/treks/Chopta-Tungnath-trek.jpg',
    category: 'trekking',
    alt: { en: 'Chopta Tungnath Trek', hi: 'चोपता तुंगनाथ ट्रेक' },
  },
  {
    id: '4',
    url: '/restaurant/home-style-rajma.webp',
    category: 'food',
    alt: { en: 'Home Style Rajma', hi: 'घर जैसा राजमा' },
  },
  {
    id: '5',
    url: '/nearby-attractions/deoria-tal.jpg',
    category: 'views',
    alt: { en: 'Deoria Tal Lake', hi: 'दियोरिया ताल झील' },
  },
  {
    id: '6',
    url: '/rooms-iamges-repos/GulbandLuxury_RoomwithAttachedBathroom_/WhatsApp_Image_2026-02-13_at_17.14.18.jpeg',
    category: 'property',
    alt: { en: 'Gulband Luxury Room', hi: 'गुलबंद लक्ज़री कमरा' },
  },
  {
    id: '7',
    url: '/treks/ChoptaChandrashilaTungnathTrekwithDeoriatal.jpg',
    category: 'trekking',
    alt: { en: 'Chopta Chandrashila Trek with Deoria Tal', hi: 'चोपता चंद्रशिला ट्रेक दियोरिया ताल के साथ' },
  },
  {
    id: '8',
    url: '/restaurant/Aloo-Paratha.jpg',
    category: 'food',
    alt: { en: 'Aloo Paratha', hi: 'आलू पराठा' },
  },
  {
    id: '9',
    url: '/nearby-attractions/RohiniBugyal.webp',
    category: 'views',
    alt: { en: 'Rohini Bugyal Meadows', hi: 'रोहिणी बुग्याल मैदान' },
  },
  {
    id: '10',
    url: '/rooms-iamges-repos/1-blulaq-room/WhatsApp_Unknown_2026-03-20_at_15.30.39/WhatsApp_Image_2026-02-13_at_17.11.53.jpeg',
    category: 'property',
    alt: { en: 'Bulaq Room Interior', hi: 'बुलाक कमरे का इंटीरियर' },
  },
  {
    id: '11',
    url: '/nearby-attractions/TungnathTemple.webp',
    category: 'trekking',
    alt: { en: 'Tungnath Temple', hi: 'तुंगनाथ मंदिर' },
  },
  {
    id: '12',
    url: '/restaurant/parathas.webp',
    category: 'food',
    alt: { en: 'Fresh Parathas', hi: 'ताज़े पराठे' },
  },
];
