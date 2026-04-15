import axios from 'axios';

const API = axios.create({
  baseURL: 'http://10.0.2.2:8000', // emulator
});

export const sendChat = (message: string) => {
  return API.post('/chat/', { message });
};