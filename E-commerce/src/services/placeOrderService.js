
import axios from 'axios';
import { API } from '../constants/api';

export const placeOrderService = async () => {
    try {
        const userId = sessionStorage.getItem('userId');
        const response = await axios.get(API.GET_USER(userId));
        return response.data.address;
    } catch (error) {
        throw error.response?.data || error;
    }
};
