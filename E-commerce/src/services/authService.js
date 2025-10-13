import axios from 'axios';
import { API } from '../constants/api';

export const loginUserService = async (username, password) => {
    try {
        const response = await axios.post(API.LOGIN, { username, password, expiresInMins: 30 });
        return response.data;
    } catch (err) {
        throw err.response?.data || err;
    }
};

export const signupUserService = async (payload) => {
    try {
        const response = await axios.post(API.SIGNUP, payload);
        return response.data;
    } catch (err) {
        throw err.response?.data || err;
    }
};
