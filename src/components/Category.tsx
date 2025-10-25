import type { CategoryItem } from "../data/categoryData"
import "./Category.css"

interface CategoryProps {
  items: CategoryItem[]
  initialIndex?: number;
}
const Category = ({ items, initialIndex = 0 }: CategoryProps) => {


  return (
    <>
      <div className="category-wrapper">
        <div className="category-main">
          <img src={items[initialIndex].image} className="category-image" />
          <header className="category-text">{items[initialIndex].text}</header>
        </div>
      </div>
    </>
  )
}

export default Category
