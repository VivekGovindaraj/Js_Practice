import api from './api';

export const loginUser = async (credentials) => {
    const loggedInUser = await api.post('auth/login', credentials);
    return loggedInUser.data;
}