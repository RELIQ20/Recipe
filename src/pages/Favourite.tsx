import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { RecipeList } from "../data/recipeData";
import NavTop from "../components/NavTop";
import NavBot from "../components/NavBot";
import heart from "../assets/heart.svg";

const Favorites = () => {
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const navigate = useNavigate();

  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem("favorites");
      setFavorites(saved ? JSON.parse(saved) : []);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((favId) => favId !== id)
        : [...prev, id]
    );
  };

  const favoriteRecipes = RecipeList.filter((recipe) => favorites.includes(recipe.id));

  return (
    <>
      <NavTop />

      <div className="favorites-container">

        <h1>Favorite Recipes</h1>

        {favoriteRecipes.length === 0 ? (
          <p>No favorite recipes yet!</p>
        ) : (
          favoriteRecipes.map((recipe) => (
            <div key={recipe.id} className="recipe-card" style={{ border: "1px solid #ddd", padding: "10px", margin: "10px", borderRadius: "5px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3 style={{ cursor: "pointer" }} onClick={() => navigate(`/recipe/${recipe.id}`)}>
                  {recipe.header}
                </h3>
                <img
                  src={heart}
                  alt="favorite"
                  style={{ width: "24px", cursor: "pointer", filter: favorites.includes(recipe.id) ? "hue-rotate(90deg)" : "none" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(recipe.id);
                  }}
                />
              </div>
              <img src={recipe.image} alt={recipe.header} style={{ width: "100%", maxHeight: "150px", objectFit: "cover" }} />
              <p>{recipe.content}</p>
            </div>
          ))
        )}
      </div>
      <NavBot />
    </>
  );
};

export default Favorites;
