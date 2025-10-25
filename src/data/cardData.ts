import sample1 from "../assets/sample.jpg";
import sample2 from "../assets/sample1.jpg"
import sample3 from "../assets/sample2.jpg"

export interface CardItem {
    image: string;
    text: string;
    id: number;
}

export const cardItemArray: CardItem[] = [
    { image: sample1, text: "REdiscover", id: 1 },
    { image: sample2, text: "RElive", id: 2 },
    { image: sample3, text: "RElish", id: 3 },
];


