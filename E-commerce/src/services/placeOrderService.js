import axios from 'axios';

const userId = sessionStorage.getItem('userId');

export const placeOrderService=async () => {
    try {
        const response=await axios.get(`https://dummyjson.com/users/${userId}`);
        console.log(response.data.address,"address");
                
        return response.data.address;
    } catch (error) 
    {
        throw error.response?.data||error;       
    }    
}