/* eslint-disable camelcase */
import { Point, SimplePoint } from '../types'

export const simplePoints: SimplePoint[] = [
  {
    id: 1,
    administrative_area_id: 12,
    formatted_address: 'вулиця Степана Бандери, 12, Львів, Львівська область, 79013, Україна',
    organization_name: 'НУ "ЛП". Центр допомоги студентам',
    lat: 49.835108,
    lng: 24.012035,
    tz: 'Europe/Kyiv',
    is_open: true,
    labels: [1, 3, 5],
    next_state: {
      weekday: 2,
      time: '18:00',
    },
  },

  {
    id: 2,
    administrative_area_id: 9,
    formatted_address: 'вулиця Велика Васильківська / вулиця Басейна, 1/3-2, Київ, 01004, Україна',
    organization_name: 'Пінчук Арт Центр Допомога',
    lat: 50.442221,
    lng: 30.520573,
    tz: 'Europe/Kyiv',
    is_open: true,
    labels: [2, 4],
    next_state: {
      weekday: 2,
      time: '18:00',
    },
  },

  {
    id: 3,
    administrative_area_id: 12,
    formatted_address: 'вулиця Ставропігійська, 1, Львів, Львівська область, 79008, Україна',
    organization_name: 'Аптека-музей. Допомога медикаменти',
    lat: 49.842978,
    lng: 24.031111,
    tz: 'Europe/Kyiv',
    is_open: true,
    labels: [7],
    next_state: {
      weekday: 2,
      time: '18:00',
    },
  },

  {
    id: 4,
    administrative_area_id: 12,
    formatted_address: 'вулиця Генерала Чупринки, 71, Львів, Львівська область, 79057, Україна',
    organization_name: 'Червоний Хрест Львів',
    lat: 49.825641,
    lng: 24.002157,
    tz: 'Europe/Kyiv',
    is_open: true,
    labels: [1, 2],
    next_state: {
      weekday: 3,
      time: '17:00',
    },
  },

  {
    id: 5,
    administrative_area_id: 9,
    formatted_address: 'вулиця Хрещатик, 22, Київ, 01001, Україна',
    organization_name: 'Help Ukraine Center',
    lat: 50.447387,
    lng: 30.522103,
    tz: 'Europe/Kyiv',
    is_open: true,
    labels: [3, 5],
    next_state: {
      weekday: 5,
      time: '16:00',
    },
  },

  {
    id: 6,
    administrative_area_id: 9,
    formatted_address: 'вулиця Богдана Хмельницького, 37, Київ, 01030, Україна',
    organization_name: 'Medical Help Point',
    lat: 50.446889,
    lng: 30.507944,
    tz: 'Europe/Kyiv',
    is_open: true,
    labels: [7],
    next_state: {
      weekday: 1,
      time: '20:00',
    },
  },

  {
    id: 7,
    administrative_area_id: 12,
    formatted_address: 'проспект Червоної Калини, 36, Львів, Львівська область, 79049, Україна',
    organization_name: 'Food Support Center',
    lat: 49.795595,
    lng: 24.055218,
    tz: 'Europe/Kyiv',
    is_open: true,
    labels: [4, 5],
    next_state: {
      weekday: 4,
      time: '19:00',
    },
  },

  {
    id: 8,
    administrative_area_id: 12,
    formatted_address: 'вулиця Замарстинівська, 274, Львів, Львівська область, 79068, Україна',
    organization_name: 'Shelter Support Point',
    lat: 49.867263,
    lng: 24.021408,
    tz: 'Europe/Kyiv',
    is_open: true,
    labels: [2, 6],
    next_state: {
      weekday: 6,
      time: '22:00',
    },
  },

  {
    id: 9,
    administrative_area_id: 15,
    formatted_address: 'вулиця Пушкінська, 44, Одеса, Одеська область, 65026, Україна',
    organization_name: 'Community Support Hub Odesa',
    lat: 46.475198,
    lng: 30.748287,
    tz: 'Europe/Kyiv',
    is_open: true,
    labels: [1, 4, 6],
    next_state: {
      weekday: 2,
      time: '15:00',
    },
  },

  {
    id: 10,
    administrative_area_id: 3,
    formatted_address: 'проспект Дмитра Яворницького, 72, Дніпро, Дніпропетровська область, 49000, Україна',
    organization_name: 'Dnipro Relief Station',
    lat: 48.466024,
    lng: 35.042183,
    tz: 'Europe/Kyiv',
    is_open: true,
    labels: [2, 3, 5],
    next_state: {
      weekday: 1,
      time: '18:30',
    },
  },
]

export const points: Point[] = [
  {
    id: 1,
    formatted_address: 'вулиця Степана Бандери, 12, Львів, Львівська область, 79013, Україна',
    organization_name: 'НУ "ЛП". Центр допомоги студентам',
    organization_icon: '',
    is_open: true,
    tz: 'Europe/Kyiv',
    website: 'http://lpnu.ua/',
    number: '+380 32 258 26 10',
    labels: [1, 3, 5],
    next_state: {
      weekday: 2,
      time: '18:00',
    },
    description:
      'Університетський центр підтримки, де можна отримати первинну консультацію, інформаційну допомогу та базову координацію студентських звернень.',
    business_hours: [
      {
        weekday: 1,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 2,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 3,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 4,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 5,
        open_hours: '09:00',
        close_hours: '18:00',
      },
    ],
  },
  {
    id: 2,
    formatted_address: 'вулиця Велика Васильківська / вулиця Басейна, 1/3-2, Київ, 01004, Україна',
    organization_name: 'Пінчук Арт Центр Допомога',
    organization_icon: '',
    is_open: true,
    tz: 'Europe/Kyiv',
    website: 'https://new.pinchukartcentre.org/',
    number: '+380 67 243 18 77',
    labels: [2, 4],
    next_state: {
      weekday: 2,
      time: '18:00',
    },
    description:
      'Інформаційний і волонтерський пункт у центрі Києва, що може використовуватися як локація підтримки, координації подій і допомоги відвідувачам.',
    business_hours: [
      {
        weekday: 2,
        open_hours: '12:00',
        close_hours: '21:00',
      },
      {
        weekday: 3,
        open_hours: '12:00',
        close_hours: '21:00',
      },
      {
        weekday: 4,
        open_hours: '12:00',
        close_hours: '21:00',
      },
      {
        weekday: 5,
        open_hours: '12:00',
        close_hours: '21:00',
      },
      {
        weekday: 6,
        open_hours: '12:00',
        close_hours: '21:00',
      },
      {
        weekday: 7,
        open_hours: '12:00',
        close_hours: '21:00',
      },
    ],
  },

  {
    id: 3,
    formatted_address: 'вулиця Ставропігійська, 1, Львів, Львівська область, 79008, Україна',
    organization_name: 'Аптека-музей. Допомога медикаменти',
    organization_icon: '',
    is_open: true,
    tz: 'Europe/Kyiv',
    website: 'http://lvivpharmacy.org.ua/',
    number: '+380 32 272 05 41',
    labels: [7],
    next_state: {
      weekday: 2,
      time: '18:00',
    },
    description:
      'Локація у центральній частині Львова, яка може використовуватися як пункт видачі медикаментів, консультацій та базової підтримки.',
    business_hours: [
      {
        weekday: 1,
        open_hours: '10:00',
        close_hours: '18:00',
      },
      {
        weekday: 2,
        open_hours: '10:00',
        close_hours: '18:00',
      },
      {
        weekday: 3,
        open_hours: '10:00',
        close_hours: '18:00',
      },
      {
        weekday: 4,
        open_hours: '10:00',
        close_hours: '18:00',
      },
      {
        weekday: 5,
        open_hours: '10:00',
        close_hours: '18:00',
      },
    ],
  },

  {
    id: 4,
    formatted_address: 'вулиця Генерала Чупринки, 71, Львів, Львівська область, 79057, Україна',
    organization_name: 'Червоний Хрест Львів',
    organization_icon: '',
    is_open: true,
    tz: 'Europe/Kyiv',
    website: 'https://redcross.org.ua/',
    number: '+380 32 237 09 99',
    labels: [1, 2],
    next_state: {
      weekday: 3,
      time: '17:00',
    },
    description:
      'Пункт підтримки з гуманітарною допомогою, консультуванням і координацією волонтерських активностей у Львові.',
    business_hours: [
      {
        weekday: 1,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 2,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 3,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 4,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 5,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 6,
        open_hours: '10:00',
        close_hours: '15:00',
      },
    ],
  },

  {
    id: 5,
    formatted_address: 'вулиця Хрещатик, 22, Київ, 01001, Україна',
    organization_name: 'Help Ukraine Center',
    organization_icon: '',
    is_open: true,
    tz: 'Europe/Kyiv',
    website: 'https://help.org.ua/',
    number: '+380 44 000 00 05',
    labels: [3, 5],
    next_state: {
      weekday: 5,
      time: '16:00',
    },
    description:
      'Міський центр координації допомоги, де можна отримати інформаційну підтримку, направлення та базові ресурси.',
    business_hours: [
      {
        weekday: 1,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 2,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 3,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 4,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 5,
        open_hours: '09:00',
        close_hours: '17:00',
      },
    ],
  },

  {
    id: 6,
    formatted_address: 'вулиця Богдана Хмельницького, 37, Київ, 01030, Україна',
    organization_name: 'Medical Help Point',
    organization_icon: '',
    is_open: true,
    tz: 'Europe/Kyiv',
    website: 'https://medhelp.ua/',
    number: '+380 44 000 00 06',
    labels: [7],
    next_state: {
      weekday: 1,
      time: '20:00',
    },
    description:
      'Пункт медичної допомоги з фокусом на первинні консультації, медикаменти та маршрутизацію звернень.',
    business_hours: [
      {
        weekday: 1,
        open_hours: '08:00',
        close_hours: '20:00',
      },
      {
        weekday: 2,
        open_hours: '08:00',
        close_hours: '20:00',
      },
      {
        weekday: 3,
        open_hours: '08:00',
        close_hours: '20:00',
      },
      {
        weekday: 4,
        open_hours: '08:00',
        close_hours: '20:00',
      },
      {
        weekday: 5,
        open_hours: '08:00',
        close_hours: '20:00',
      },
      {
        weekday: 6,
        open_hours: '10:00',
        close_hours: '16:00',
      },
    ],
  },

  {
    id: 7,
    formatted_address: 'проспект Червоної Калини, 36, Львів, Львівська область, 79049, Україна',
    organization_name: 'Food Support Center',
    organization_icon: '',
    is_open: true,
    tz: 'Europe/Kyiv',
    website: 'https://foodhelp.ua/',
    number: '+380 32 000 00 07',
    labels: [4, 5],
    next_state: {
      weekday: 4,
      time: '19:00',
    },
    description:
      'Пункт видачі продуктів харчування, гігієнічних наборів і базової гуманітарної допомоги.',
    business_hours: [
      {
        weekday: 1,
        open_hours: '09:00',
        close_hours: '19:00',
      },
      {
        weekday: 2,
        open_hours: '09:00',
        close_hours: '19:00',
      },
      {
        weekday: 3,
        open_hours: '09:00',
        close_hours: '19:00',
      },
      {
        weekday: 4,
        open_hours: '09:00',
        close_hours: '19:00',
      },
      {
        weekday: 5,
        open_hours: '09:00',
        close_hours: '19:00',
      },
    ],
  },

  {
    id: 8,
    formatted_address: 'вулиця Замарстинівська, 274, Львів, Львівська область, 79068, Україна',
    organization_name: 'Shelter Support Point',
    organization_icon: '',
    is_open: true,
    tz: 'Europe/Kyiv',
    website: 'https://shelter.ua/',
    number: '+380 32 000 00 08',
    labels: [2, 6],
    next_state: {
      weekday: 6,
      time: '22:00',
    },
    description:
      'Локація підтримки з можливістю тимчасового прихистку, консультацій та первинної координації поселення.',
    business_hours: [
      {
        weekday: 1,
        open_hours: '00:00',
        close_hours: '23:59',
      },
      {
        weekday: 2,
        open_hours: '00:00',
        close_hours: '23:59',
      },
      {
        weekday: 3,
        open_hours: '00:00',
        close_hours: '23:59',
      },
      {
        weekday: 4,
        open_hours: '00:00',
        close_hours: '23:59',
      },
      {
        weekday: 5,
        open_hours: '00:00',
        close_hours: '23:59',
      },
      {
        weekday: 6,
        open_hours: '00:00',
        close_hours: '23:59',
      },
      {
        weekday: 7,
        open_hours: '00:00',
        close_hours: '23:59',
      },
    ],
  },

  {
    id: 9,
    formatted_address: 'вулиця Пушкінська, 44, Одеса, Одеська область, 65026, Україна',
    organization_name: 'Community Support Hub Odesa',
    organization_icon: '',
    is_open: true,
    tz: 'Europe/Kyiv',
    website: 'https://communityhelp.od.ua/',
    number: '+380 48 000 00 09',
    labels: [1, 4, 6],
    next_state: {
      weekday: 2,
      time: '15:00',
    },
    description:
      'Міський хаб підтримки з волонтерською координацією, гуманітарною допомогою та консультаційним супроводом.',
    business_hours: [
      {
        weekday: 1,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 2,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 3,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 4,
        open_hours: '09:00',
        close_hours: '18:00',
      },
      {
        weekday: 5,
        open_hours: '09:00',
        close_hours: '18:00',
      },
    ],
  },

  {
    id: 10,
    formatted_address: 'проспект Дмитра Яворницького, 72, Дніпро, Дніпропетровська область, 49000, Україна',
    organization_name: 'Dnipro Relief Station',
    organization_icon: '',
    is_open: true,
    tz: 'Europe/Kyiv',
    website: 'https://relief.dp.ua/',
    number: '+380 56 000 00 10',
    labels: [2, 3, 5],
    next_state: {
      weekday: 1,
      time: '18:30',
    },
    description:
      'Станція допомоги у Дніпрі для видачі речей першої необхідності, прийому звернень і координації волонтерів.',
    business_hours: [
      {
        weekday: 1,
        open_hours: '09:00',
        close_hours: '18:30',
      },
      {
        weekday: 2,
        open_hours: '09:00',
        close_hours: '18:30',
      },
      {
        weekday: 3,
        open_hours: '09:00',
        close_hours: '18:30',
      },
      {
        weekday: 4,
        open_hours: '09:00',
        close_hours: '18:30',
      },
      {
        weekday: 5,
        open_hours: '09:00',
        close_hours: '18:30',
      },
      {
        weekday: 6,
        open_hours: '10:00',
        close_hours: '15:00',
      },
    ],
  },
]