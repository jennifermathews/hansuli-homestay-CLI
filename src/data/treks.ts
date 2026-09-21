export interface TrekDay {
  day: number;
  title: { en: string; hi: string };
  description: { en: string; hi: string };
  altitude?: string;
  distance?: string;
  duration?: string;
}

export interface Trek {
  id: string;
  name: { en: string; hi: string };
  shortName: { en: string; hi: string };
  duration: string;
  difficulty: { en: string; hi: string };
  maxAltitude: string;
  baseCost: number;
  transportCost: { fromRishikesh: number; fromDelhi: number };
  image: string;
  overview: { en: string; hi: string };
  days: TrekDay[];
  bestMonths: string[];
}

export const treks: Trek[] = [
  {
    id: 'chopta-chandrashila-deoriatal',
    name: {
      en: 'Chopta Chandrashila Tungnath Trek with Deoriatal',
      hi: 'चोपता चंद्रशिला तुंगनाथ ट्रेक दियोरिया ताल के साथ',
    },
    shortName: {
      en: 'Chandrashila with Deoriatal',
      hi: 'चंद्रशिला दियोरिया ताल के साथ',
    },
    duration: '5D 4N',
    difficulty: { en: 'Moderate', hi: 'मध्यम' },
    maxAltitude: '3,700 m / 12,000 ft',
    baseCost: 9999,
    transportCost: { fromRishikesh: 2500, fromDelhi: 4500 },
    image: '/treks/ChoptaChandrashilaTungnathTrekwithDeoriatal.jpg',
    overview: {
      en: 'An unforgettable 5-day adventure through the best of Chopta region - the pristine Deoria Tal lake, alpine meadows of Rohini Bugyal, the ancient Tungnath Temple, and the magnificent Chandrashila summit at 12,000 ft.',
      hi: 'चोपता क्षेत्र के सबसे अच्छे हिस्सों में एक अविस्मरणीय 5-दिवसीय साहसिक यात्रा - प्राचीन दियोरिया ताल, रोहिणी बुग्याल के अल्पाइन मैदान, प्राचीन तुंगनाथ मंदिर, और 12,000 फीट पर भव्य चंद्रशिला शिखर।',
    },
    days: [
      {
        day: 1,
        title: { en: 'Drive from Rishikesh to Sari', hi: 'ऋषिकेश से सारी तक ड्राइव' },
        description: {
          en: 'Scenic drive through the Garhwal Himalayas, passing through Devprayag, Rudraprayag, and Ukhimath to reach Sari village.',
          hi: 'गढ़वाल हिमालय के माध्यम से सुंदर ड्राइव, देवप्रयाग, रुद्रप्रयाग और उखीमठ से होते हुए सारी गांव पहुंचें।',
        },
        altitude: '2,000 m / 6,600 ft',
        distance: '190 km',
        duration: '7-8 hrs',
      },
      {
        day: 2,
        title: { en: 'Trek from Sari to Deoriatal', hi: 'सारी से दियोरिया ताल तक ट्रेक' },
        description: {
          en: 'A beautiful uphill trek through dense oak and rhododendron forests to reach the mesmerizing Deoria Tal, a crystal-clear lake reflecting the Chaukhamba peaks.',
          hi: 'घने बांज और बुरांश के जंगलों से होते हुए मंत्रमुग्ध करने वाली दियोरिया ताल तक एक सुंदर चढ़ाई, एक क्रिस्टल-क्लियर झील जो चौखंबा चोटियों को प्रतिबिंबित करती है।',
        },
        altitude: '2,400 m / 8,000 ft',
        distance: '3 km',
        duration: '2-3 hrs',
      },
      {
        day: 3,
        title: { en: 'Trek from Deoriatal to Baniya Kund via Rohini Bugyal', hi: 'दियोरिया ताल से बनिया कुंड तक रोहिणी बुग्याल के माध्यम से ट्रेक' },
        description: {
          en: 'A long and rewarding trek traversing through the vast alpine meadows of Rohini Bugyal, offering 360-degree panoramic views of the Himalayan ranges.',
          hi: 'रोहिणी बुग्याल के विशाल अल्पाइन घास के मैदानों से गुजरते हुए एक लंबा और पुरस्कृत ट्रेक, हिमालयी श्रृंखलाओं के 360-डिग्री मनोरम दृश्य प्रदान करता है।',
        },
        altitude: '2,600 m / 8,500 ft',
        distance: '16 km',
        duration: '5-6 hrs',
      },
      {
        day: 4,
        title: { en: 'Trek to Chandrashila via Tungnath, drive back to Sari', hi: 'तुंगनाथ के माध्यम से चंद्रशिला तक ट्रेक, सारी वापस ड्राइव' },
        description: {
          en: 'The highlight day! Visit the world\'s highest Shiva temple at Tungnath (11,500 ft) and summit Chandrashila (12,000 ft) for breathtaking 360-degree Himalayan views including Nanda Devi, Trishul, and Kedarnath peaks.',
          hi: 'मुख्य दिन! तुंगनाथ (11,500 फीट) में दुनिया के सबसे ऊंचे शिव मंदिर पर जाएं और नंदा देवी, त्रिशूल और केदारनाथ चोटियों सहित लुभावने 360-डिग्री हिमालयी दृश्यों के लिए चंद्रशिला (12,000 फीट) शिखर पर पहुंचें।',
        },
        altitude: '3,700 m / 12,000 ft',
        distance: '9-10 km',
        duration: '7-8 hrs',
      },
      {
        day: 5,
        title: { en: 'Drive to Rishikesh', hi: 'ऋषिकेश तक ड्राइव' },
        description: {
          en: 'Bid farewell to the mountains as you drive back to Rishikesh with unforgettable memories.',
          hi: 'अविस्मरणीय यादों के साथ ऋषिकेश वापस ड्राइव करते हुए पहाड़ों को विदाई दें।',
        },
        distance: '210 km',
        duration: '7-8 hrs',
      },
    ],
    bestMonths: ['March', 'April', 'May', 'June', 'September', 'October', 'November'],
  },
  {
    id: 'chopta-tungnath',
    name: {
      en: 'Chopta Tungnath Trek',
      hi: 'चोपता तुंगनाथ ट्रेक',
    },
    shortName: {
      en: 'Chopta Tungnath',
      hi: 'चोपता तुंगनाथ',
    },
    duration: '3D 2N',
    difficulty: { en: 'Easy to Moderate', hi: 'आसान से मध्यम' },
    maxAltitude: '3,700 m / 12,000 ft',
    baseCost: 4999,
    transportCost: { fromRishikesh: 2500, fromDelhi: 4500 },
    image: '/treks/Chopta-Tungnath-trek.jpg',
    overview: {
      en: 'A perfect weekend getaway combining the Tungnath-Chandrashila trek with a visit to the beautiful Deoria Tal. Ideal for those with limited time who want to experience the best of Chopta.',
      hi: 'तुंगनाथ-चंद्रशिला ट्रेक को सुंदर दियोरिया ताल की यात्रा के साथ जोड़ने वाला एक आदर्श सप्ताहांत अवकाश। सीमित समय वाले उन लोगों के लिए आदर्श जो चोपता का सर्वश्रेष्ठ अनुभव करना चाहते हैं।',
    },
    days: [
      {
        day: 1,
        title: { en: 'Drive from Rishikesh to Sari', hi: 'ऋषिकेश से सारी तक ड्राइव' },
        description: {
          en: 'Scenic drive through the Garhwal Himalayas to reach Sari village. Settle in at Hansuli Homestay and enjoy the evening mountain views.',
          hi: 'गढ़वाल हिमालय के माध्यम से सारी गांव पहुंचने के लिए सुंदर ड्राइव। हंसुली होमस्टे में बसें और शाम के पहाड़ी दृश्यों का आनंद लें।',
        },
        altitude: '2,000 m / 6,600 ft',
        distance: '190 km',
        duration: '7-8 hrs',
      },
      {
        day: 2,
        title: { en: 'Sari to Chandrashila via Tungnath, drive back to Sari', hi: 'सारी से तुंगनाथ के माध्यम से चंद्रशिला, सारी वापस ड्राइव' },
        description: {
          en: 'The main trek day! Reach Tungnath Temple, the highest Shiva temple in the world, then summit Chandrashila Peak for stunning panoramic Himalayan views.',
          hi: 'मुख्य ट्रेक दिन! दुनिया के सबसे ऊंचे शिव मंदिर तुंगनाथ मंदिर पहुंचें, फिर शानदार मनोरम हिमालयी दृश्यों के लिए चंद्रशिला शिखर पर पहुंचें।',
        },
        altitude: '3,700 m / 12,000 ft',
        distance: '9-10 km',
        duration: '7-8 hrs',
      },
      {
        day: 3,
        title: { en: 'Sari to Deoriatal and drive to Rishikesh', hi: 'सारी से दियोरिया ताल और ऋषिकेश तक ड्राइव' },
        description: {
          en: 'Short morning trek to the beautiful Deoria Tal lake, then drive back to Rishikesh with lasting memories of the Himalayas.',
          hi: 'सुंदर दियोरिया ताल झील तक छोटा सुबह का ट्रेक, फिर हिमालय की स्थायी यादों के साथ ऋषिकेश वापस ड्राइव।',
        },
        altitude: '2,400 m / 8,000 ft',
        distance: '3 km trek + 210 km drive',
        duration: '2-3 hrs trek + 7-8 hrs drive',
      },
    ],
    bestMonths: ['March', 'April', 'May', 'June', 'September', 'October', 'November'],
  },
];

export const packingList = [
  { en: 'Warm layers & thermals', hi: 'गर्म कपड़े और थर्मल' },
  { en: 'Waterproof jacket', hi: 'वॉटरप्रूफ जैकेट' },
  { en: 'Trekking shoes', hi: 'ट्रेकिंग जूते' },
  { en: 'Water bottle (1-2L)', hi: 'पानी की बोतल (1-2 लीटर)' },
  { en: 'Sunscreen & sunglasses', hi: 'सनस्क्रीन और धूप का चश्मा' },
  { en: 'Flashlight / headlamp', hi: 'टॉर्च / हेडलैंप' },
  { en: 'Personal medicines', hi: 'व्यक्तिगत दवाइयां' },
  { en: 'Backpack (20-30L)', hi: 'बैकपैक (20-30 लीटर)' },
  { en: 'Woolen cap & gloves', hi: 'ऊनी टोपी और दस्ताने' },
  { en: 'Energy snacks', hi: 'ऊर्जा स्नैक्स' },
];
