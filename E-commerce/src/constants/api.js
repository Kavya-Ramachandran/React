export const API = {
  LOGIN: 'https://dummyjson.com/user/login',
  SIGNUP: 'https://dummyjson.com/users/add',
  GET_USER: (userId) => `https://dummyjson.com/users/${userId}`,
  PRODUCTS: 'https://dummyjson.com/products?limit=194'
};

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER_ID: 'userId',
  USERNAME: 'username',
  EMAIL: 'email'
};
