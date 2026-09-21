export interface Attraction {
  id: string;
  name: { en: string; hi: string };
  distance: string;
  description: { en: string; hi: string };
  highlight: { en: string; hi: string };
  image: string;
  category: 'lake' | 'temple' | 'peak' | 'meadow' | 'town';
}

export const attractions: Attraction[] = [
  {
    id: 'deoria-tal',
    name: { en: 'Deoria Tal', hi: 'दियोरिया ताल' },
    distance: '380 m',
    description: {
      en: 'A pristine emerald lake nestled at 2,438 m altitude, famous for its mirror-like reflection of the Chaukhamba peaks. A short trek from Sari village leads to this enchanting lake surrounded by dense oak and rhododendron forests.',
      hi: 'एक प्राचीन पन्ना झील जो 2,438 मीटर की ऊंचाई पर बसी है, चौखंबा चोटियों के दर्पण जैसे प्रतिबिंब के लिए प्रसिद्ध है। सारी गांव से एक छोटा ट्रेक इस मंत्रमुग्ध करने वाली झील तक ले जाता है।',
    },
    highlight: { en: 'Mirror-like reflections of Chaukhamba peaks', hi: 'चौखंबा चोटियों का दर्पण जैसा प्रतिबिंब' },
    image: '/nearby-attractions/deoria-tal.jpg',
    category: 'lake',
  },
  {
    id: 'tungnath',
    name: { en: 'Tungnath Temple', hi: 'तुंगनाथ मंदिर' },
    distance: '12 km',
    description: {
      en: 'The highest Shiva temple in the world at 3,680 m, Tungnath is one of the Panch Kedar temples. This 1,000-year-old temple offers a deeply spiritual experience surrounded by breathtaking Himalayan panoramas.',
      hi: '3,680 मीटर पर दुनिया का सबसे ऊंचा शिव मंदिर, तुंगनाथ पंच केदार मंदिरों में से एक है। यह 1,000 साल पुराना मंदिर लुभावने हिमालयी दृश्यों से घिरा एक गहरा आध्यात्मिक अनुभव प्रदान करता है।',
    },
    highlight: { en: 'Highest Shiva temple in the world', hi: 'दुनिया का सबसे ऊंचा शिव मंदिर' },
    image: '/nearby-attractions/TungnathTemple.webp',
    category: 'temple',
  },
  {
    id: 'chandrashila',
    name: { en: 'Chandrashila Peak', hi: 'चंद्रशिला शिखर' },
    distance: '14 km',
    description: {
      en: 'At 4,000 m, Chandrashila summit offers a 360-degree panoramic view of the Himalayan ranges including Nanda Devi, Trishul, Kedarnath, Bandarpoonch, and Chaukhamba peaks. The sunrise from here is legendary.',
      hi: '4,000 मीटर पर, चंद्रशिला शिखर नंदा देवी, त्रिशूल, केदारनाथ, बंदरपूंछ और चौखंबा चोटियों सहित हिमालयी श्रृंखलाओं का 360-डिग्री मनोरम दृश्य प्रदान करता है।',
    },
    highlight: { en: '360-degree Himalayan panorama', hi: '360-डिग्री हिमालयी मनोरमा' },
    image: '/nearby-attractions/ChandrashilaPeak.webp',
    category: 'peak',
  },
  {
    id: 'chopta',
    name: { en: 'Chopta', hi: 'चोपता' },
    distance: '8 km',
    description: {
      en: 'Often called "Mini Switzerland of India," Chopta is a pristine hill station with lush green meadows and dense forests. It serves as the base for the Tungnath and Chandrashila treks.',
      hi: '"भारत का मिनी स्विट्जरलैंड" कहा जाने वाला, चोपता हरे-भरे घास के मैदानों और घने जंगलों के साथ एक प्राचीन हिल स्टेशन है। यह तुंगनाथ और चंद्रशिला ट्रेक के लिए आधार के रूप में कार्य करता है।',
    },
    highlight: { en: 'Mini Switzerland of India', hi: 'भारत का मिनी स्विट्जरलैंड' },
    image: '/nearby-attractions/Chopta.jpg',
    category: 'meadow',
  },
  {
    id: 'rohini-bugyal',
    name: { en: 'Rohini Bugyal', hi: 'रोहिणी बुग्याल' },
    distance: '18 km',
    description: {
      en: 'A stunning high-altitude alpine meadow that transforms into a carpet of wildflowers during summer. This vast grassland offers unobstructed views of snow-capped Himalayan peaks.',
      hi: 'एक शानदार उच्च ऊंचाई वाला अल्पाइन घास का मैदान जो गर्मियों के दौरान जंगली फूलों की चादर में बदल जाता है। यह विशाल घास का मैदान बर्फ से ढकी हिमालयी चोटियों के निर्बाध दृश्य प्रदान करता है।',
    },
    highlight: { en: 'Stunning alpine meadow with wildflowers', hi: 'जंगली फूलों के साथ शानदार अल्पाइन घास का मैदान' },
    image: '/nearby-attractions/RohiniBugyal.webp',
    category: 'meadow',
  },
  {
    id: 'ukhimath',
    name: { en: 'Ukhimath', hi: 'उखीमठ' },
    distance: '15 km',
    description: {
      en: 'The winter seat of Lord Kedarnath and Madhyamaheshwar. This ancient town is rich in mythology and houses the idols of Kedarnath during winter months. It offers a unique cultural and spiritual experience.',
      hi: 'भगवान केदारनाथ और मध्यमहेश्वर का शीतकालीन निवास। यह प्राचीन शहर पौराणिक कथाओं से समृद्ध है और सर्दियों के महीनों में केदारनाथ की मूर्तियों का निवास है।',
    },
    highlight: { en: 'Winter seat of Lord Kedarnath', hi: 'भगवान केदारनाथ का शीतकालीन निवास' },
    image: '/nearby-attractions/Ukhimath.webp',
    category: 'town',
  },
  {
    id: 'kalimath',
    name: { en: 'Kalimath', hi: 'कालीमठ' },
    distance: '25 km',
    description: {
      en: 'A sacred Shakti Peeth dedicated to Goddess Kali, located at the confluence of two rivers. It is believed to be one of the places where parts of Goddess Sati fell.',
      hi: 'देवी काली को समर्पित एक पवित्र शक्ति पीठ, दो नदियों के संगम पर स्थित है। माना जाता है कि यह उन स्थानों में से एक है जहां देवी सती के अंग गिरे थे।',
    },
    highlight: { en: 'Sacred Shakti Peeth temple', hi: 'पवित्र शक्ति पीठ मंदिर' },
    image: '/nearby-attractions/Kalimath.jpg',
    category: 'temple',
  },
  {
    id: 'augustmuni',
    name: { en: 'Augustmuni', hi: 'अगस्त्यमुनि' },
    distance: '30 km',
    description: {
      en: 'Named after the sage Agastya, this small town on the banks of river Mandakini has an ancient temple dedicated to the sage. It serves as a gateway to Kedarnath and Chopta.',
      hi: 'ऋषि अगस्त्य के नाम पर, मंदाकिनी नदी के किनारे यह छोटा शहर ऋषि को समर्पित एक प्राचीन मंदिर है। यह केदारनाथ और चोपता का प्रवेश द्वार है।',
    },
    highlight: { en: 'Gateway to Kedarnath region', hi: 'केदारनाथ क्षेत्र का प्रवेश द्वार' },
    image: '/nearby-attractions/Augustmuni.jpg',
    category: 'town',
  },
];

export const dayTrips = [
  {
    title: { en: '1-Day: Deoria Tal Trek', hi: '1-दिन: दियोरिया ताल ट्रेक' },
    description: {
      en: 'Morning trek to Deoria Tal (3 km), spend time at the lake, return by afternoon.',
      hi: 'सुबह दियोरिया ताल तक ट्रेक (3 किमी), झील पर समय बिताएं, दोपहर तक वापस।',
    },
  },
  {
    title: { en: '2-Day: Tungnath-Chandrashila', hi: '2-दिन: तुंगनाथ-चंद्रशिला' },
    description: {
      en: 'Day 1: Drive to Chopta, trek to Tungnath & Chandrashila. Day 2: Deoria Tal trek.',
      hi: 'दिन 1: चोपता तक ड्राइव, तुंगनाथ और चंद्रशिला तक ट्रेक। दिन 2: दियोरिया ताल ट्रेक।',
    },
  },
  {
    title: { en: '3-Day: Complete Chopta Circuit', hi: '3-दिन: संपूर्ण चोपता सर्किट' },
    description: {
      en: 'Day 1: Deoria Tal. Day 2: Rohini Bugyal. Day 3: Tungnath & Chandrashila summit.',
      hi: 'दिन 1: दियोरिया ताल। दिन 2: रोहिणी बुग्याल। दिन 3: तुंगनाथ और चंद्रशिला शिखर।',
    },
  },
];
