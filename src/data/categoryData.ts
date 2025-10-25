import breakfast from "../assets/breakfast.png"
import brunch from "../assets/brunch.png"
import lunch from "../assets/lunch.png"
import dinner from "../assets/dinner.png"
import snacks from "../assets/snacks.png"
import dessert from "../assets/dessert.png"

export interface CategoryItem {
    image: string;
    text: string;
    id: number;
};

export const CategoryList: CategoryItem[] = [
    { image: breakfast, text: "Breakfast", id: 1 },
    { image: brunch, text: "Brunch", id: 2 },
    { image: lunch, text: "Lunch", id: 3 },
    { image: dinner, text: "Dinner", id: 4 },
    { image: snacks, text: "Snacks", id: 5 },
    { image: dessert, text: "Desserts", id: 6 },
];
