import {Dimensions} from 'react-native';

export const API_BASE_URL = 'https://api.example.com';
export const API_ENDPOINTS = {
  getUsers: '/users',
  getPosts: '/posts',
};

export const s3Options = {
  keyPrefix: 'uploads/',
  bucket: 'pushyy-app',
  region: 'us-west-2',
  accessKey: 'AKIA2OS2KQJKGLET7ZE5',
  secretKey: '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',
  successActionStatus: 201,
};

export const s3baseUrl = 'https://pushyy-app.s3.amazonaws.com/';

export const FONT_FAMILIES = {
  bold: 'PlusJakartaSans-Bold',
  semiBold: 'PlusJakartaSans-SemiBold',
  medium: 'PlusJakartaSans-Medium',
  regular: 'PlusJakartaSans-Regular',
};

export const navigationStrings = {
  AuthStackNavigatorAuthenticate: 'AuthStackNavigator',
};

export const selectSocial = [
  'In a Relationship',
  'Talking Stage',
  'No Strings Attached',
  'Friends With Benefits',
  'One Night Stand',
  'Booty Call',
  'Situationship',
  'Engaged',
  'Married',
  'Its Complicated',
  'Don’t Really Know',
];
export const COLORS = {
  primary: '#80007A',
  linear1: '#120864',
  linear2: '#C252CE',
  textGray: '#637587',
  gray: '#DAD8DA',
  white: '#FFFFFF',
  black: '#121417',
  red: '#D00000',
  lightGray: '#F0F2F5',
  border: '#868686',
  social: '#E8E8E8',
  imgGray: '#D9D9D9',
  tabColor: '#ADA7E0',
  tabGray: '#F4F4F4',
  pink: '#FFC7FA',
  chatGray: '#DAD8DA',
};

export const FONT_SIZES = {
  eight: 8,
  ten: 10,
  twelve: 12,
  fourteen: 14,
  sixteen: 16,
  eighteen: 18,
  twenty: 20,
  twentyTwo: 22,
  twentyFour: 24,
  twentySix: 26,
  twentyEight: 28,
  thirty: 30,
  thirtyTwo: 32,
  thirtyFour: 34,
  thirtySix: 36,
  thirtyEight: 38,
  forty: 40,
  fifty: 50,
  sixtyFour: 64,
};

export const ActionTypes = {
  FETCH_USERS_REQUEST: 'FETCH_USERS_REQUEST',
  FETCH_USERS_SUCCESS: 'FETCH_USERS_SUCCESS',
  FETCH_USERS_FAILURE: 'FETCH_USERS_FAILURE',
  // ...
};

export const selectMeet = [
  'Met in real life',
  'Tinder',
  'Aisle',
  'Bumble',
  'Hinge',
  'Badoo',
  'Feeld',
  'OkCupid',
  'Boo',
  'BLK Dating: Meet Black Singles',
  'Match Dating',
  'Coffee Meets Bagel',
  'Feeld',
  'Chispa',
  'Other',
];

export const PAGE_SIZE = 10;
export const DATE_FORMAT = 'MM/DD/YYYY';
export const {height: SCREEN_HEIGHT, width: SCREEN_WIDTH} =
  Dimensions.get('window');
