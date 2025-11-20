import axios from "axios";

export const getData =()=> {
    return axios.get( "http://127.0.0.1:8000/register/");
}
export const postDetails = (data)=> {
    return axios.post("http://127.0.0.1:8000/register/",data)
}
export const postloginDetails = (data)=> {
    return axios.post("http://127.0.0.1:8000/login/",data)
}

