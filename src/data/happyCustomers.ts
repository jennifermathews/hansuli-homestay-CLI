export interface HappyCustomerMedia {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
}

export const happyCustomerMedia: HappyCustomerMedia[] = [
  {
    id: '1',
    type: 'video',
    url: '/happy-past-customers/customer-revivew1.mp4',
  },
  {
    id: '2',
    type: 'image',
    url: '/happy-past-customers/happy-guests1.jpg',
  },
  {
    id: '3',
    type: 'video',
    url: '/happy-past-customers/customer2.mp4',
  },
  {
    id: '4',
    type: 'image',
    url: '/happy-past-customers/happy-guests3.jpg',
  },
  {
    id: '5',
    type: 'video',
    url: '/happy-past-customers/customer3.mp4',
  },
  {
    id: '6',
    type: 'image',
    url: '/happy-past-customers/happy-guests4.jpg',
  },
  {
    id: '7',
    type: 'image',
    url: '/happy-past-customers/happy-guests5.jpg',
  },
  {
    id: '8',
    type: 'image',
    url: '/happy-past-customers/happy-guests6.jpg',
  },
  {
    id: '9',
    type: 'video',
    url: '/happy-past-customers/happy-guests9.mp4',
  },
  {
    id: '10',
    type: 'image',
    url: '/happy-past-customers/happy-guests7.jpg',
  },
  {
    id: '11',
    type: 'image',
    url: '/happy-past-customers/happy-guests8.jpg',
  },
];
