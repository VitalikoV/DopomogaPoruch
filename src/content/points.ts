/* eslint-disable camelcase */
import { Point, SimplePoint } from '../types'

export const simplePoints: SimplePoint[] = [
  {
    id: 1,
    administrative_area_id: 12,
    formatted_address: 'вулиця Степана Бандери, 12, Львів, Львівська область, 79000',
    organization_name: 'НУ "ЛП". Центр допомоги студентам',
    lat: 49.8342148,
    lng: 24.0158855,
    tz: '',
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
    formatted_address: 'вул. Велика Васильківська, вулиця Басейна, 1, 3-2, Київ, 01004',
    organization_name: 'Пінчук Арт Центр Допомога',
    lat: 50.447876,
    lng: 30.4921519,
    tz: '',
    is_open: true,
    labels: [2, 4],
    next_state: {
      weekday: 2,
      time: '18:00',
    },
  },

  {
    id: 1,
    administrative_area_id: 12,
    formatted_address: 'вулиця Ставропігійська, Львів, Львівська область, 79008',
    organization_name: 'Аптека-музей. Допомога медикаменти',
    lat: 49.843035,
    lng: 24.0290372,
    tz: '',
    is_open: true,
    labels: [7],
    next_state: {
      weekday: 2,
      time: '18:00',
    },
  },
]
export const points: Point[] = [
  {
    id: 1,
    formatted_address: 'вулиця Степана Бандери, 12, Львів, Львівська область, 79000',
    organization_name: 'НУ "ЛП". Центр допомоги студентам',
    organization_icon: '',
    is_open: true,
    tz: '',
    website: 'http://lpnu.ua/',
    number: '+380 000 00 00 00',
    labels: [1, 3, 5],
    next_state: {
      weekday: 2,
      time: '18:00',
    },
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    business_hours: [
      {
        weekday: 1,
        open_hours: '9:00',
        close_hours: '18:00',
      },
    ],
  },
  {
    id: 2,
    formatted_address: 'вул. Велика Васильківська, вулиця Басейна, 1, 3-2, Київ, 01004',
    organization_name: 'Пінчук Арт Центр Допомога',
    organization_icon: '',
    is_open: true,
    tz: '',
    website: 'https://new.pinchukartcentre.org/',
    number: '+380 000 00 00 00',
    labels: [2, 4],
    next_state: {
      weekday: 2,
      time: '18:00',
    },
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    business_hours: [
      {
        weekday: 1,
        open_hours: '9:00',
        close_hours: '18:00',
      },
    ],
  },

  {
    id: 2,
    formatted_address: 'вулиця Ставропігійська, Львів, Львівська область, 79008',
    organization_name: 'Аптека-музей. Допомога медикаменти',
    organization_icon: '',
    is_open: true,
    tz: '',
    website: 'http://lvivpharmacy.org.ua/',
    number: '+380 000 00 00 00',
    labels: [2, 4],
    next_state: {
      weekday: 2,
      time: '18:00',
    },
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    business_hours: [
      {
        weekday: 1,
        open_hours: '9:00',
        close_hours: '18:00',
      },
    ],
  },
]
