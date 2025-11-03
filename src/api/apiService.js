import { mockRestaurants } from './mockData';


export const fetchRestaurants = () => {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ data: mockRestaurants }), 400);
    });
};


export const fetchRestaurantById = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const r = mockRestaurants.find(x => x.id === id);
            if (r) resolve({ data: r });
            else reject(new Error('Not found'));
        }, 300);
    });
};