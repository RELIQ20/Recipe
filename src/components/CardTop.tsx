import { useState } from "react"
import previous from "../assets/back.svg"
import next from "../assets/next.svg"
import { type CardItem } from "../data/cardData"
import './CardTop.css'

interface CardProps {
  items: CardItem[];
  initialIndex?: number;
}

const CardTop = ({ items, initialIndex = 0 }: CardProps) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)

  const nextCard = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  }
  const previousCard = () => {
    setCurrentIndex((prevIndex) => prevIndex === 0 ? items.length - 1 : prevIndex - 1)
  }

  return (
    <>
      <div className="cardTop-wrapper">
        <div className="cardTop-main">
          <img src={items[currentIndex].image} alt="food" className="food-image" />
          <img src={next} alt="food" className="cardTop-navbutton" id="nextbutton" onClick={nextCard} />
          <img src={previous} alt="food" className="cardTop-navbutton" id="previousbutton" onClick={previousCard} />
          <header className="cardTop-foodlabel">{items[currentIndex].text}</header>
        </div>
      </div>
    </>
  )
}

export default CardTop

