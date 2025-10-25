import { useState, useEffect } from "react";
import type { RecipeItem } from "../data/recipeData";
import heartOff from "../assets/heart-inactive.png";
import heartOn from "../assets/heart-active.png";
import "./FoodDivider.css";

interface FoodDividerProps {
  recipe: RecipeItem;
  onClick: () => void;
}

const FoodDivider = ({ recipe, onClick }: FoodDividerProps) => {
  // Load initial favorite state from localStorage
  const [isFavorite, setIsFavorite] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved).includes(recipe.id) : false;
  });

  // Save to localStorage when isFavorite changes
  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    const favorites = saved ? JSON.parse(saved) : [];
    if (isFavorite && !favorites.includes(recipe.id)) {
      favorites.push(recipe.id);
      localStorage.setItem("favorites", JSON.stringify(favorites));
    } else if (!isFavorite && favorites.includes(recipe.id)) {
      const newFavs = favorites.filter((id: number) => id !== recipe.id);
      localStorage.setItem("favorites", JSON.stringify(newFavs));
    }
  }, [isFavorite, recipe.id]);

  return (
    <div className="foodDivider-totalwrap">
      <img
        src={isFavorite ? heartOn : heartOff}
        alt="favorite"
        onClick={(e) => {
          e.stopPropagation(); // Prevent card click
          setIsFavorite(!isFavorite);
        }}
        className="toggle-fav"
      />
      <div className="foodDivider-wrapper" onClick={onClick}>
        <div className="foodDivider-main">
          <aside className="foodDivider-imagesection">
            <img src={recipe.image} alt={recipe.header} className="foodDivider-image" />
          </aside>
          <section className="foodDivider-contentsection">
            <header className="foodDivider-headersection">{recipe.header}</header>
            <p className="foodDivider-descsection">{recipe.content}</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default FoodDivider;
