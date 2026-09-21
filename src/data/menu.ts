export interface MenuItem {
  name: { en: string; hi: string };
  price: number;
  isVeg: boolean;
  isPopular?: boolean;
}

export interface MenuCategory {
  name: { en: string; hi: string };
  subcategories: {
    name: { en: string; hi: string };
    items: MenuItem[];
  }[];
}

export const menuData: MenuCategory[] = [
  {
    name: { en: 'Breakfast', hi: 'नाश्ता' },
    subcategories: [
      {
        name: { en: 'Parathas', hi: 'पराठे' },
        items: [
          { name: { en: 'Aloo Paratha', hi: 'आलू पराठा' }, price: 60, isVeg: true, isPopular: true },
          { name: { en: 'Aloo Pyaj Paratha', hi: 'आलू प्याज पराठा' }, price: 70, isVeg: true },
          { name: { en: 'Gobi Paratha', hi: 'गोभी पराठा' }, price: 80, isVeg: true },
          { name: { en: 'Egg Paratha', hi: 'अंडा पराठा' }, price: 80, isVeg: false },
          { name: { en: 'Paneer Paratha', hi: 'पनीर पराठा' }, price: 90, isVeg: true, isPopular: true },
          { name: { en: 'Mix Veg Paratha', hi: 'मिक्स वेज पराठा' }, price: 100, isVeg: true },
        ],
      },
      {
        name: { en: 'Poori & Eggs', hi: 'पूरी और अंडा' },
        items: [
          { name: { en: 'Poori Aloo Sabji', hi: 'पूरी आलू सब्जी' }, price: 80, isVeg: true },
          { name: { en: 'Poori Chhola', hi: 'पूरी छोला' }, price: 100, isVeg: true, isPopular: true },
          { name: { en: 'Egg Bhujiya', hi: 'अंडा भुजिया' }, price: 50, isVeg: false },
          { name: { en: 'Omelette', hi: 'ऑमलेट' }, price: 50, isVeg: false },
        ],
      },
      {
        name: { en: 'Bread Items', hi: 'ब्रेड आइटम' },
        items: [
          { name: { en: 'Bread Toast', hi: 'ब्रेड टोस्ट' }, price: 50, isVeg: true },
          { name: { en: 'Bread Jam', hi: 'ब्रेड जैम' }, price: 50, isVeg: true },
          { name: { en: 'Bread Peanut Butter', hi: 'ब्रेड पीनट बटर' }, price: 80, isVeg: true },
          { name: { en: 'Bread Omelette', hi: 'ब्रेड ऑमलेट' }, price: 60, isVeg: false },
          { name: { en: 'Bun Omelette', hi: 'बन ऑमलेट' }, price: 60, isVeg: false },
          { name: { en: 'Bun Maska', hi: 'बन मस्का' }, price: 50, isVeg: true },
        ],
      },
      {
        name: { en: 'Healthy Options', hi: 'स्वस्थ विकल्प' },
        items: [
          { name: { en: 'Poha', hi: 'पोहा' }, price: 80, isVeg: true },
          { name: { en: 'Upma', hi: 'उपमा' }, price: 70, isVeg: true },
          { name: { en: 'Namkeen Daliya', hi: 'नमकीन दलिया' }, price: 80, isVeg: true },
          { name: { en: 'Namkeen Seviyan', hi: 'नमकीन सेवइयां' }, price: 70, isVeg: true },
          { name: { en: 'Besan Chilla', hi: 'बेसन चीला' }, price: 100, isVeg: true },
        ],
      },
    ],
  },
  {
    name: { en: 'Fast Food', hi: 'फास्ट फूड' },
    subcategories: [
      {
        name: { en: 'Maggi & Pasta', hi: 'मैगी और पास्ता' },
        items: [
          { name: { en: 'Plain Maggi', hi: 'सादी मैगी' }, price: 50, isVeg: true, isPopular: true },
          { name: { en: 'Veg Maggi', hi: 'वेज मैगी' }, price: 60, isVeg: true },
          { name: { en: 'Chowmein', hi: 'चाउमीन' }, price: 50, isVeg: true },
          { name: { en: 'Pasta', hi: 'पास्ता' }, price: 90, isVeg: true },
          { name: { en: 'Macaroni', hi: 'मैकरोनी' }, price: 100, isVeg: true },
        ],
      },
      {
        name: { en: 'Sandwiches', hi: 'सैंडविच' },
        items: [
          { name: { en: 'Cream Cheese Sandwich', hi: 'क्रीम चीज़ सैंडविच' }, price: 80, isVeg: true },
          { name: { en: 'Paneer Sandwich', hi: 'पनीर सैंडविच' }, price: 90, isVeg: true },
          { name: { en: 'Veg Mayo Sandwich', hi: 'वेज मेयो सैंडविच' }, price: 100, isVeg: true },
        ],
      },
    ],
  },
  {
    name: { en: 'Lunch / Dinner', hi: 'दोपहर / रात का खाना' },
    subcategories: [
      {
        name: { en: 'Daal', hi: 'दाल' },
        items: [
          { name: { en: 'Rajma', hi: 'राजमा' }, price: 140, isVeg: true, isPopular: true },
          { name: { en: 'Moong Daal', hi: 'मूंग दाल' }, price: 150, isVeg: true },
          { name: { en: 'Masoor Daal', hi: 'मसूर दाल' }, price: 120, isVeg: true },
          { name: { en: 'Red Masoor Daal', hi: 'लाल मसूर दाल' }, price: 130, isVeg: true },
          { name: { en: 'Mix Veg Daal', hi: 'मिक्स वेज दाल' }, price: 160, isVeg: true },
        ],
      },
      {
        name: { en: 'Vegetables', hi: 'सब्जियां' },
        items: [
          { name: { en: 'Matar Paneer', hi: 'मटर पनीर' }, price: 120, isVeg: true, isPopular: true },
          { name: { en: 'Aloo Jeera', hi: 'आलू जीरा' }, price: 70, isVeg: true },
          { name: { en: 'Aloo Matar', hi: 'आलू मटर' }, price: 80, isVeg: true },
          { name: { en: 'Lauki', hi: 'लौकी' }, price: 70, isVeg: true },
          { name: { en: 'Palak', hi: 'पालक' }, price: 60, isVeg: true },
          { name: { en: 'Shimla Mirch', hi: 'शिमला मिर्च' }, price: 70, isVeg: true },
          { name: { en: 'Band Gobi', hi: 'बंद गोभी' }, price: 90, isVeg: true },
          { name: { en: 'Phool Gobi', hi: 'फूल गोभी' }, price: 70, isVeg: true },
          { name: { en: 'Mix Veg Sabji', hi: 'मिक्स वेज सब्जी' }, price: 110, isVeg: true },
        ],
      },
      {
        name: { en: 'Rice', hi: 'चावल' },
        items: [
          { name: { en: 'Jeera Rice', hi: 'जीरा चावल' }, price: 80, isVeg: true },
          { name: { en: 'Plain Rice', hi: 'सादा चावल' }, price: 70, isVeg: true },
        ],
      },
      {
        name: { en: 'Roti', hi: 'रोटी' },
        items: [
          { name: { en: 'Butter Roti', hi: 'बटर रोटी' }, price: 15, isVeg: true },
          { name: { en: 'Tawa Roti', hi: 'तवा रोटी' }, price: 10, isVeg: true },
          { name: { en: 'Ragi Roti', hi: 'रागी रोटी' }, price: 15, isVeg: true },
        ],
      },
      {
        name: { en: 'Chicken', hi: 'चिकन' },
        items: [
          { name: { en: 'Chicken Curry', hi: 'चिकन करी' }, price: 160, isVeg: false, isPopular: true },
          { name: { en: 'Chicken Biryani', hi: 'चिकन बिरयानी' }, price: 200, isVeg: false, isPopular: true },
        ],
      },
    ],
  },
  {
    name: { en: 'Soups & Drinks', hi: 'सूप और पेय' },
    subcategories: [
      {
        name: { en: 'Tea', hi: 'चाय' },
        items: [
          { name: { en: 'Milk Tea', hi: 'दूध वाली चाय' }, price: 30, isVeg: true, isPopular: true },
          { name: { en: 'Lemon Tea', hi: 'नींबू चाय' }, price: 25, isVeg: true },
          { name: { en: 'Black Tea', hi: 'काली चाय' }, price: 25, isVeg: true },
          { name: { en: 'Green Tea', hi: 'ग्रीन टी' }, price: 20, isVeg: true },
        ],
      },
      {
        name: { en: 'Coffee', hi: 'कॉफ़ी' },
        items: [
          { name: { en: 'Milk Coffee', hi: 'दूध कॉफ़ी' }, price: 70, isVeg: true },
          { name: { en: 'Cold Coffee', hi: 'कोल्ड कॉफ़ी' }, price: 100, isVeg: true },
          { name: { en: 'Black Coffee', hi: 'ब्लैक कॉफ़ी' }, price: 50, isVeg: true },
        ],
      },
      {
        name: { en: 'Soups', hi: 'सूप' },
        items: [
          { name: { en: 'Sweet Corn Veg Soup', hi: 'स्वीट कॉर्न वेज सूप' }, price: 70, isVeg: true },
          { name: { en: 'Tomato Soup', hi: 'टमाटर सूप' }, price: 60, isVeg: true, isPopular: true },
          { name: { en: 'Green Soup', hi: 'ग्रीन सूप' }, price: 60, isVeg: true },
          { name: { en: 'Hot & Sour Veg Soup', hi: 'हॉट एंड सॉर वेज सूप' }, price: 70, isVeg: true },
          { name: { en: 'Mix Veg Soup', hi: 'मिक्स वेज सूप' }, price: 80, isVeg: true },
        ],
      },
      {
        name: { en: 'Local Juices', hi: 'स्थानीय जूस' },
        items: [
          { name: { en: 'Buransh Juice', hi: 'बुरांश जूस' }, price: 70, isVeg: true, isPopular: true },
          { name: { en: 'Malta Juice', hi: 'माल्टा जूस' }, price: 60, isVeg: true, isPopular: true },
          { name: { en: 'Aawala Juice', hi: 'आंवला जूस' }, price: 60, isVeg: true },
          { name: { en: 'Nimbu Pani', hi: 'नींबू पानी' }, price: 50, isVeg: true },
        ],
      },
    ],
  },
  {
    name: { en: 'Snacks', hi: 'स्नैक्स' },
    subcategories: [
      {
        name: { en: 'Pakoras & More', hi: 'पकोड़े और अन्य' },
        items: [
          { name: { en: 'Onion Pakora', hi: 'प्याज पकोड़ा' }, price: 130, isVeg: true, isPopular: true },
          { name: { en: 'Bread Pakora', hi: 'ब्रेड पकोड़ा' }, price: 150, isVeg: true },
          { name: { en: 'Potato Pakora', hi: 'आलू पकोड़ा' }, price: 110, isVeg: true },
          { name: { en: 'Cauliflower Pakora', hi: 'गोभी पकोड़ा' }, price: 140, isVeg: true },
          { name: { en: 'Mix Veg Pakora', hi: 'मिक्स वेज पकोड़ा' }, price: 160, isVeg: true },
          { name: { en: 'Popcorn', hi: 'पॉपकॉर्न' }, price: 100, isVeg: true },
        ],
      },
    ],
  },
  {
    name: { en: 'Water & Cold Drinks', hi: 'पानी और कोल्ड ड्रिंक' },
    subcategories: [
      {
        name: { en: 'Beverages', hi: 'पेय पदार्थ' },
        items: [
          { name: { en: 'Bisleri Water', hi: 'बिसलेरी पानी' }, price: 30, isVeg: true },
          { name: { en: 'Soft Drink', hi: 'सॉफ्ट ड्रिंक' }, price: 60, isVeg: true },
          { name: { en: 'Hard Drink', hi: 'हार्ड ड्रिंक' }, price: 60, isVeg: true },
        ],
      },
    ],
  },
];
