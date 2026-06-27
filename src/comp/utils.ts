import { useState, useEffect, useCallback } from 'react';
import { atom } from 'jotai'

export const useElementSize = (ref: any) => {
    const [size, setSize] = useState({ width: 0, height: 0 });

    const updateSize = useCallback(() => {
        if (ref.current) {
            setSize({
                width: ref.current.offsetWidth,
                height: ref.current.offsetHeight,
            });
        }
    }, [ref]);

    useEffect(() => {
        const observer = new ResizeObserver(() => {
            updateSize();
        });

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [ref, updateSize]);

    return { size };
};

export const ordersData = [
    {
        id: 1,
        username: 'john_doe',
        phone: '555-1234',
        address: '123 Maple Street, Springfield',
        type: 'delivery',
        item_count: 3,
        total_cost: 30.47,
    },
    {
        id: 2,
        username: 'jane_smith',
        phone: '555-5678',
        address: '456 Oak Avenue, Springfield',
        type: 'pickup',
        item_count: 1,
        total_cost: 12.49,
    },
    {
        id: 3,
        username: 'mark_jones',
        phone: '555-8765',
        address: '789 Pine Road, Springfield',
        type: 'delivery',
        item_count: 2,
        total_cost: 17.98,
    },
    {
        id: 4,
        username: 'lucy_harris',
        phone: '555-4321',
        address: '321 Birch Lane, Springfield',
        type: 'pickup',
        item_count: 4,
        total_cost: 33.97,
    },
    {
        id: 5,
        username: 'mike_wilson',
        phone: '555-6789',
        address: '654 Cedar Court, Springfield',
        type: 'delivery',
        item_count: 2,
        total_cost: 18.98,
    },
];

export const menuData = [
    {
        id: 1,
        name: 'Margherita Pizza',
        pic: 'margherita.jpg',
        cost: 9.99,
        created_on: '2024-09-02',
        info: 'Classic cheese pizza with fresh basil and tomato sauce.',
    },
    {
        id: 2,
        name: 'Spaghetti Carbonara',
        pic: 'carbonara.jpg',
        cost: 12.49,
        created_on: '2024-09-02',
        info: 'Creamy pasta with pancetta, egg, and Parmesan cheese.',
    },
    {
        id: 3,
        name: 'Caesar Salad',
        pic: 'caesar_salad.jpg',
        cost: 7.99,
        created_on: '2024-09-02',
        info: 'Crisp romaine lettuce with Caesar dressing, croutons, and Parmesan.',
    },
    {
        id: 4,
        name: 'Grilled Chicken Sandwich',
        pic: 'chicken_sandwich.jpg',
        cost: 8.99,
        created_on: '2024-09-02',
        info: 'Grilled chicken breast with lettuce, tomato, and mayo on a toasted bun.',
    },
    {
        id: 5,
        name: 'Chocolate Lava Cake',
        pic: 'lava_cake.jpg',
        cost: 6.50,
        created_on: '2024-09-02',
        info: 'Warm chocolate cake with a molten center, served with vanilla ice cream.',
    },
];

export interface IOrderItem {
    name: string,
    price: number,
    category: string,
    info: string,
    pic: string
    id: number,
}

const test_data = [
    // Dessert
    { id: 1, name: 'Chocolate Cake', price: '$5.00', category: 'Dessert', info: 'Rich chocolate sponge with ganache.', pic: 'chocolate_cake.jpg' },
    { id: 2, name: 'Apple Pie', price: '$4.50', category: 'Dessert', info: 'Traditional apple pie with a flaky crust.', pic: 'apple_pie.jpg' },
    { id: 3, name: 'Ice Cream Sundae', price: '$3.50', category: 'Dessert', info: 'Vanilla ice cream with chocolate syrup and toppings.', pic: 'ice_cream_sundae.jpg' },
    { id: 4, name: 'Tiramisu', price: '$6.00', category: 'Dessert', info: 'Classic Italian dessert with coffee flavor.', pic: 'tiramisu.jpg' },

    // Drinks
    { id: 5, name: 'Cappuccino', price: '$3.00', category: 'Drinks', info: 'Freshly brewed coffee with steamed milk foam.', pic: 'cappuccino.jpg' },
    { id: 6, name: 'Lemonade', price: '$2.50', category: 'Drinks', info: 'Freshly squeezed lemons with a hint of sugar.', pic: 'lemonade.jpg' },
    { id: 7, name: 'Green Smoothie', price: '$4.00', category: 'Drinks', info: 'A healthy blend of spinach, apple, and banana.', pic: 'green_smoothie.jpg' },
    { id: 8, name: 'Iced Tea', price: '$2.00', category: 'Drinks', info: 'Cold black tea with lemon and mint.', pic: 'iced_tea.jpg' },

    // Appetizers
    { id: 9, name: 'Garlic Bread', price: '$3.50', category: 'Appetizers', info: 'Toasted bread with garlic and herbs.', pic: 'garlic_bread.jpg' },
    { id: 10, name: 'Bruschetta', price: '$4.00', category: 'Appetizers', info: 'Grilled bread topped with diced tomatoes and basil.', pic: 'bruschetta.jpg' },
    { id: 11, name: 'Mozzarella Sticks', price: '$5.00', category: 'Appetizers', info: 'Fried mozzarella served with marinara sauce.', pic: 'mozzarella_sticks.jpg' },
    { id: 12, name: 'Stuffed Mushrooms', price: '$6.00', category: 'Appetizers', info: 'Mushrooms stuffed with cheese and herbs.', pic: 'stuffed_mushrooms.jpg' },

    // Main Course
    { id: 13, name: 'Grilled Chicken', price: '$10.00', category: 'Main Course', info: 'Grilled chicken breast served with vegetables.', pic: 'grilled_chicken.jpg' },
    { id: 14, name: 'Spaghetti Bolognese', price: '$12.00', category: 'Main Course', info: 'Classic Italian pasta with meat sauce.', pic: 'spaghetti_bolognese.jpg' },
    { id: 15, name: 'Beef Steak', price: '$15.00', category: 'Main Course', info: 'Juicy steak cooked to your preference.', pic: 'beef_steak.jpg' },
    { id: 16, name: 'Vegetable Stir-fry', price: '$8.00', category: 'Main Course', info: 'Mixed vegetables stir-fried with soy sauce.', pic: 'vegetable_stir_fry.jpg' },

    // Salads
    { id: 17, name: 'Caesar Salad', price: '$7.00', category: 'Salads', info: 'Romaine lettuce, parmesan, and croutons with Caesar dressing.', pic: 'caesar_salad.jpg' },
    { id: 18, name: 'Greek Salad', price: '$6.50', category: 'Salads', info: 'Tomatoes, cucumbers, olives, and feta cheese.', pic: 'greek_salad.jpg' },
    { id: 19, name: 'Quinoa Salad', price: '$8.00', category: 'Salads', info: 'Healthy quinoa salad with mixed greens and lemon dressing.', pic: 'quinoa_salad.jpg' },
    { id: 20, name: 'Caprese Salad', price: '$7.50', category: 'Salads', info: 'Fresh mozzarella, tomatoes, and basil with balsamic drizzle.', pic: 'caprese_salad.jpg' },

    // Snacks
    { id: 21, name: 'Chips & Salsa', price: '$3.00', category: 'Snacks', info: 'Crispy tortilla chips with spicy salsa.', pic: 'chips_salsa.jpg' },
    { id: 22, name: 'Pretzels', price: '$2.50', category: 'Snacks', info: 'Soft pretzels served with mustard.', pic: 'pretzels.jpg' },
    { id: 23, name: 'Popcorn', price: '$2.00', category: 'Snacks', info: 'Buttery popcorn freshly popped.', pic: 'popcorn.jpg' },
    { id: 24, name: 'Nachos', price: '$5.00', category: 'Snacks', info: 'Tortilla chips topped with cheese and jalapenos.', pic: 'nachos.jpg' },

    // Sushi
    { id: 0, name: 'California Roll', price: '$8.00', category: 'Sushi', info: 'Crab, avocado, cucumber rolled in rice and seaweed.', pic: 'california_roll.jpg' },
    { id: 0, name: 'Spicy Tuna Roll', price: '$9.00', category: 'Sushi', info: 'Fresh tuna with spicy mayo sauce.', pic: 'spicy_tuna_roll.jpg' },
    { id: 0, name: 'Salmon Nigiri', price: '$10.00', category: 'Sushi', info: 'Sliced salmon over vinegared rice.', pic: 'salmon_nigiri.jpg' },
    { id: 0, name: 'Eel Roll', price: '$11.00', category: 'Sushi', info: 'Grilled eel with avocado and cucumber.', pic: 'eel_roll.jpg' }

];

export const cartOpenAtom = atom(false)

export const cartItemsAtom = atom([] as (IOrderItem & { no: number })[])

export const orderItemsAtom  = atom([] as IOrderItem[])