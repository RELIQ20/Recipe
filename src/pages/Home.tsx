import CardTop from "../components/CardTop"
import Category from "../components/Category"
import FoodDivider from "../components/FoodDivider"
import NavBot from "../components/NavBot"
import NavTop from "../components/NavTop"
import { cardItemArray } from "../data/cardData"
import { CategoryList } from "../data/categoryData"
import { RecipeList } from "../data/recipeData"
import grid from "../assets/grid.png"
import list from "../assets/list.png"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

const Home = () => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const navigate = useNavigate()

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Toggle favorite
  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((favId) => favId !== id)
        : [...prev, id]
    );
  };

  const filteredRecipes = RecipeList.filter((recipe) => {
    const matchesCategory = filter === 'All' || recipe.category === filter;
    const matchesSearch = recipe.header.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (

    <>
      <NavTop />

      <input type="search" placeholder="What would you like to cook?" value={search} onChange={(e) => setSearch(e.target.value)} />

      <h1 className="home-text">Recommendation</h1>
      <CardTop items={cardItemArray} initialIndex={0} />

      <h2 className="home-text">Categories</h2>
      <div className="homeCategoryWrapper">
        {CategoryList.map((item, index) => (
          <Category key={item.id} items={CategoryList} initialIndex={index} />
        ))}
      </div>

      <div className="opt-section">
        <details className="filtertag">
          <summary>Filter</summary>
          <ul className="dropdown-filtertag">
            <li onClick={() => setFilter('All')}>All</li>
            <li onClick={() => setFilter('Breakfast')}>Breakfast</li>
            <li onClick={() => setFilter('Lunch')}>Lunch</li>
            <li onClick={() => setFilter('Dinner')}>Dinner</li>
            <li onClick={() => setFilter('Dessert')}>Dessert</li>
            <li onClick={() => setFilter('Snack')}>Snacks</li>
          </ul>
        </details>

        <div className="viewopt">
          <img alt="view1" src={grid} className="view" />
          <img alt="view2" src={list} className="view" />
        </div>
      </div>

      {filteredRecipes.map((recipe) => (
        <FoodDivider key={recipe.id} recipe={recipe} onClick={() => navigate(`/recipe/${recipe.id}`)} />
      ))}

      <NavBot />

    </>
  )
}

export default Home
