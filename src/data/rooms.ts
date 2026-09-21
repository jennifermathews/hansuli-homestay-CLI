export interface Room {
  id: string;
  name: string;
  type: 'hotel' | 'homestay';
  description: { en: string; hi: string };
  feature: { en: string; hi: string };
  maxOccupancy: number;
  pricing: {
    roomOnly: number;
    withBreakfast: number;
    withMeals: number;
  };
  images: string[];
  amenities: string[];
}

export const hotelRooms: Room[] = [
  {
    id: 'bulaq',
    name: 'Bulaq',
    type: 'hotel',
    description: {
      en: 'A deluxe room offering stunning mountain views with elegant decor and all modern comforts for a memorable stay.',
      hi: 'शानदार पहाड़ी दृश्यों के साथ एक डीलक्स कमरा, सुरुचिपूर्ण सजावट और यादगार ठहराव के लिए सभी आधुनिक सुविधाएं।',
    },
    feature: { en: 'Deluxe Room with Mountain View', hi: 'पहाड़ी दृश्य के साथ डीलक्स कमरा' },
    maxOccupancy: 2,
    pricing: { roomOnly: 3499, withBreakfast: 3700, withMeals: 3999 },
    images: [
      '/rooms-iamges-repos/1-blulaq-room/WhatsApp_Unknown_2026-03-20_at_15.30.39/WhatsApp_Image_2026-02-13_at_17.11.53.jpeg',
      '/rooms-iamges-repos/1-blulaq-room/WhatsApp_Unknown_2026-03-20_at_15.30.39/WhatsApp_Image_2026-02-13_at_17.11.53_(1).jpeg',
      '/rooms-iamges-repos/1-blulaq-room/WhatsApp_Unknown_2026-03-20_at_15.30.39/WhatsApp_Image_2026-02-13_at_17.11.54.jpeg',
      '/rooms-iamges-repos/1-blulaq-room/WhatsApp_Unknown_2026-03-20_at_15.30.39/WhatsApp_Image_2026-02-13_at_17.11.54_(1).jpeg',
      '/rooms-iamges-repos/1-blulaq-room/WhatsApp_Unknown_2026-03-20_at_15.30.39/WhatsApp_Image_2026-02-13_at_17.11.54_(2).jpeg',
    ],
    amenities: ['King Size Bed', 'Panoramic Window', 'Balcony', 'Tea/Coffee Maker', 'Geyser', 'Room Service', 'Power Backup', 'Towels'],
  },
  {
    id: 'nathuli',
    name: 'Nathuli',
    type: 'hotel',
    description: {
      en: 'A deluxe room with a private balcony offering breathtaking valley views, perfect for couples seeking serenity.',
      hi: 'एक निजी बालकनी के साथ डीलक्स कमरा जो लुभावने घाटी दृश्य प्रदान करता है, शांति की तलाश में जोड़ों के लिए आदर्श।',
    },
    feature: { en: 'Deluxe Room with Balcony & Valley View', hi: 'बालकनी और घाटी दृश्य के साथ डीलक्स कमरा' },
    maxOccupancy: 2,
    pricing: { roomOnly: 3500, withBreakfast: 3700, withMeals: 4000 },
    images: [
      '/rooms-iamges-repos/2-Nathuli_Deluxe_Room-with_Balcony-Sea-view_/images/WhatsApp_Image_2026-02-13_at_17.13.14.jpeg',
      '/rooms-iamges-repos/2-Nathuli_Deluxe_Room-with_Balcony-Sea-view_/images/WhatsApp_Image_2026-02-13_at_17.13.14_(1).jpeg',
      '/rooms-iamges-repos/2-Nathuli_Deluxe_Room-with_Balcony-Sea-view_/images/WhatsApp_Image_2026-02-13_at_17.13.15.jpeg',
      '/rooms-iamges-repos/2-Nathuli_Deluxe_Room-with_Balcony-Sea-view_/images/WhatsApp_Image_2026-02-13_at_17.13.15_(1).jpeg',
    ],
    amenities: ['King Size Bed', 'Panoramic Window', 'Balcony', 'Tea/Coffee Maker', 'Geyser', 'Room Service', 'Power Backup', 'Towels'],
  },
  {
    id: 'gulband',
    name: 'Gulband',
    type: 'hotel',
    description: {
      en: 'A spacious luxury room with an attached bathroom, designed for families and groups wanting premium comfort.',
      hi: 'संलग्न बाथरूम के साथ एक विशाल लक्ज़री कमरा, प्रीमियम आराम चाहने वाले परिवारों और समूहों के लिए डिज़ाइन किया गया।',
    },
    feature: { en: 'Luxury Room with Attached Bathroom', hi: 'संलग्न बाथरूम के साथ लक्ज़री कमरा' },
    maxOccupancy: 3,
    pricing: { roomOnly: 5000, withBreakfast: 5200, withMeals: 5500 },
    images: [
      '/rooms-iamges-repos/GulbandLuxury_RoomwithAttachedBathroom_/WhatsApp_Image_2026-02-13_at_17.14.18.jpeg',
      '/rooms-iamges-repos/GulbandLuxury_RoomwithAttachedBathroom_/WhatsApp_Image_2026-02-13_at_17.14.18_(1).jpeg',
      '/rooms-iamges-repos/GulbandLuxury_RoomwithAttachedBathroom_/WhatsApp_Image_2026-02-13_at_17.14.19.jpeg',
      '/rooms-iamges-repos/GulbandLuxury_RoomwithAttachedBathroom_/WhatsApp_Image_2026-02-13_at_17.14.19_(1).jpeg',
    ],
    amenities: ['King + Single Bed', 'Panoramic Window', 'Balcony', 'Tea/Coffee Maker', 'Geyser', 'Room Service', 'Power Backup', 'Outdoor Dining', 'Towels'],
  },
  {
    id: 'dhaguli',
    name: 'Dhaguli',
    type: 'hotel',
    description: {
      en: 'A luxury room with panoramic mountain views, offering spacious interiors and premium amenities for the perfect retreat.',
      hi: 'मनोरम पहाड़ी दृश्यों के साथ एक लक्ज़री कमरा, आदर्श आश्रय के लिए विशाल इंटीरियर और प्रीमियम सुविधाएं।',
    },
    feature: { en: 'Luxury Room with Mountain View', hi: 'पहाड़ी दृश्य के साथ लक्ज़री कमरा' },
    maxOccupancy: 3,
    pricing: { roomOnly: 5000, withBreakfast: 5200, withMeals: 5500 },
    images: [
      '/rooms-iamges-repos/DhaguliLuxury_Roomwith_MountainView/WhatsApp_Image_2026-02-13_at_17.15.24.jpeg',
      '/rooms-iamges-repos/DhaguliLuxury_Roomwith_MountainView/WhatsApp_Image_2026-02-13_at_17.15.24_(1).jpeg',
      '/rooms-iamges-repos/DhaguliLuxury_Roomwith_MountainView/WhatsApp_Image_2026-02-13_at_17.15.24_(2).jpeg',
      '/rooms-iamges-repos/DhaguliLuxury_Roomwith_MountainView/WhatsApp_Image_2026-02-13_at_17.15.25.jpeg',
      '/rooms-iamges-repos/DhaguliLuxury_Roomwith_MountainView/WhatsApp_Image_2026-02-13_at_17.15.25_(1).jpeg',
    ],
    amenities: ['King + Single Bed', 'Panoramic Window', 'Balcony', 'Tea/Coffee Maker', 'Geyser', 'Room Service', 'Power Backup', 'Outdoor Dining', 'Towels'],
  },
];

export const homestayRooms: Room[] = [
  {
    id: 'fyoli',
    name: 'Fyoli',
    type: 'homestay',
    description: {
      en: 'A cozy room with beautiful mountain views, perfect for travelers seeking an authentic Himalayan homestay experience.',
      hi: 'सुंदर पहाड़ी दृश्यों के साथ एक आरामदायक कमरा, प्रामाणिक हिमालयी होमस्टे अनुभव चाहने वाले यात्रियों के लिए आदर्श।',
    },
    feature: { en: 'Room with Mountain View', hi: 'पहाड़ी दृश्य के साथ कमरा' },
    maxOccupancy: 2,
    pricing: { roomOnly: 1400, withBreakfast: 1600, withMeals: 1800 },
    images: [
      '/rooms-iamges-repos/FyoliRoomwithMountainview/WhatsApp_Image_2026-02-13_at_17.16.54.jpeg',
      '/rooms-iamges-repos/FyoliRoomwithMountainview/WhatsApp_Image_2026-02-13_at_17.16.54_(1).jpeg',
    ],
    amenities: ['King Size Bed', 'Panoramic Window', 'Balcony', 'Geyser', 'Room Service', 'Power Backup', 'Towels'],
  },
  {
    id: 'malta',
    name: 'Malta',
    type: 'homestay',
    description: {
      en: 'A charming room with a private balcony, offering a peaceful space to unwind amidst the mountains.',
      hi: 'एक निजी बालकनी के साथ एक आकर्षक कमरा, पहाड़ों के बीच आराम करने के लिए एक शांतिपूर्ण स्थान।',
    },
    feature: { en: 'Room with Balcony', hi: 'बालकनी के साथ कमरा' },
    maxOccupancy: 3,
    pricing: { roomOnly: 1900, withBreakfast: 2200, withMeals: 2700 },
    images: [
      '/rooms-iamges-repos/MaltaRoomwithBalcony_/WhatsApp_Image_2026-02-13_at_17.17.43.jpeg',
      '/rooms-iamges-repos/MaltaRoomwithBalcony_/WhatsApp_Image_2026-02-13_at_17.17.43_(1).jpeg',
    ],
    amenities: ['King + Single Bed', 'Panoramic Window', 'Balcony', 'Geyser', 'Room Service', 'Power Backup', 'Outdoor Dining', 'Towels'],
  },
  {
    id: 'raksha-danda',
    name: 'Raksha Danda',
    type: 'homestay',
    description: {
      en: 'A comfortable room with a balcony, ideal for couples looking for a budget-friendly mountain escape.',
      hi: 'बालकनी के साथ एक आरामदायक कमरा, बजट-अनुकूल पहाड़ी पलायन की तलाश में जोड़ों के लिए आदर्श।',
    },
    feature: { en: 'Room with Balcony', hi: 'बालकनी के साथ कमरा' },
    maxOccupancy: 2,
    pricing: { roomOnly: 1400, withBreakfast: 1600, withMeals: 1800 },
    images: [
      '/rooms-iamges-repos/RakshaDandaRoomwithBalcony/WhatsApp_Image_2026-02-13_at_17.20.29.jpeg',
      '/rooms-iamges-repos/RakshaDandaRoomwithBalcony/WhatsApp_Image_2026-02-13_at_17.20.29_(1).jpeg',
      '/rooms-iamges-repos/RakshaDandaRoomwithBalcony/WhatsApp_Image_2026-02-13_at_17.20.30.jpeg',
    ],
    amenities: ['King Size Bed', 'Panoramic Window', 'Balcony', 'Geyser', 'Room Service', 'Power Backup', 'Towels'],
  },
  {
    id: 'syalmi-bugyal',
    name: 'Syalmi Bugyal',
    type: 'homestay',
    description: {
      en: 'Named after the famous alpine meadow, this room offers mountain views and a tranquil atmosphere for families.',
      hi: 'प्रसिद्ध अल्पाइन घास के मैदान के नाम पर, यह कमरा परिवारों के लिए पहाड़ी दृश्य और शांत वातावरण प्रदान करता है।',
    },
    feature: { en: 'Room with Mountain View', hi: 'पहाड़ी दृश्य के साथ कमरा' },
    maxOccupancy: 3,
    pricing: { roomOnly: 1800, withBreakfast: 2200, withMeals: 2700 },
    images: [
      '/rooms-iamges-repos/SyalmiBugyalRoomwithMountainview/WhatsApp_Image_2026-02-13_at_17.28.14.jpeg',
      '/rooms-iamges-repos/SyalmiBugyalRoomwithMountainview/WhatsApp_Image_2026-02-13_at_17.28.15.jpeg',
    ],
    amenities: ['King + Single Bed', 'Panoramic Window', 'Balcony', 'Geyser', 'Room Service', 'Power Backup', 'Outdoor Dining', 'Towels'],
  },
  {
    id: 'rohini-bugyal',
    name: 'Rohini Bugyal',
    type: 'homestay',
    description: {
      en: 'A well-appointed room with an attached bathroom, combining comfort with the authentic charm of a Himalayan homestay.',
      hi: 'संलग्न बाथरूम के साथ एक सुसज्जित कमरा, हिमालयी होमस्टे के प्रामाणिक आकर्षण के साथ आराम का संयोजन।',
    },
    feature: { en: 'Room with Attached Bathroom', hi: 'संलग्न बाथरूम के साथ कमरा' },
    maxOccupancy: 3,
    pricing: { roomOnly: 1800, withBreakfast: 2200, withMeals: 2700 },
    images: [
      '/rooms-iamges-repos/RohiniBugyalRoomwithAttachedbathroom/WhatsApp_Image_2026-02-13_at_17.30.39.jpeg',
      '/rooms-iamges-repos/RohiniBugyalRoomwithAttachedbathroom/WhatsApp_Image_2026-02-13_at_17.30.39_(1).jpeg',
      '/rooms-iamges-repos/RohiniBugyalRoomwithAttachedbathroom/WhatsApp_Image_2026-02-13_at_17.30.40.jpeg',
    ],
    amenities: ['King + Single Bed', 'Panoramic Window', 'Balcony', 'Geyser', 'Room Service', 'Power Backup', 'Outdoor Dining', 'Towels'],
  },
];

export const allRooms = [...hotelRooms, ...homestayRooms];

export const roomFaqs = [
  {
    q: { en: 'What is the check-in and check-out time?', hi: 'चेक-इन और चेक-आउट का समय क्या है?' },
    a: { en: 'Check-in and check-out time is 12:00 PM.', hi: 'चेक-इन और चेक-आउट का समय दोपहर 12:00 बजे है।' },
  },
  {
    q: { en: 'What ID proof is required?', hi: 'कौन सा पहचान पत्र आवश्यक है?' },
    a: { en: 'Aadhaar card is accepted as valid ID proof. Local IDs are also allowed.', hi: 'आधार कार्ड वैध पहचान पत्र के रूप में स्वीकार किया जाता है। स्थानीय ID भी स्वीकृत हैं।' },
  },
  {
    q: { en: 'Are couples allowed?', hi: 'क्या जोड़ों को अनुमति है?' },
    a: { en: 'Married couples are welcome. Unmarried couples are not allowed as per property policy.', hi: 'विवाहित जोड़ों का स्वागत है। संपत्ति की नीति के अनुसार अविवाहित जोड़ों की अनुमति नहीं है।' },
  },
  {
    q: { en: 'Is there parking available?', hi: 'क्या पार्किंग उपलब्ध है?' },
    a: { en: 'Yes, free parking is available for guests.', hi: 'हां, मेहमानों के लिए मुफ्त पार्किंग उपलब्ध है।' },
  },
  {
    q: { en: 'Can I get extra beds?', hi: 'क्या मुझे अतिरिक्त बिस्तर मिल सकता है?' },
    a: { en: 'Please contact us on WhatsApp for extra bed arrangements and charges.', hi: 'अतिरिक्त बिस्तर की व्यवस्था और शुल्क के लिए कृपया WhatsApp पर संपर्क करें।' },
  },
  {
    q: { en: 'Are pets allowed?', hi: 'क्या पालतू जानवरों की अनुमति है?' },
    a: { en: 'No, pets are not allowed on the property.', hi: 'नहीं, संपत्ति पर पालतू जानवरों की अनुमति नहीं है।' },
  },
];
