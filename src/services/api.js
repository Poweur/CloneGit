import { create } from 'axios';

export const api = create({
    baseURL: 'https://api.github.com'

})

export default api