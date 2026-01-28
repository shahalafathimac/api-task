import axios from 'axios';
const BASE_URL = "https://employee-react.onrender.com/emp"
export const loginUser = (data)=>
    axios.post(`${BASE_URL}/login`,data);
export const addDepartment = (data,token)=>
    axios.post(`${BASE_URL}/add-department`,data,{
        headers:{Authorization:token}
    });