import axios from 'axios';

export const loginUserService = async (username, password) => {
    try {
        const response = await axios.post('https://dummyjson.com/user/login', { username, password, expiresInMins: 30 });
        return response.data;
    } catch (err) {
        throw err.response?.data || err;
    }
};

export const signupUserService = async (payload) => {
    try {
        const response = await axios.post('https://dummyjson.com/users/add', payload);
        return response.data;
    } catch (err) {
        throw err.response?.data || err;
    }
};
