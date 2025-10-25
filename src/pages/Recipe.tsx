import { useParams } from "react-router-dom"
import NavBot from "../components/NavBot"
import NavTop from "../components/NavTop"
import { RecipeList } from "../data/recipeData"

const Recipe = () => {
  const { id } = useParams<{ id: string }>()
  const recipe = RecipeList.find(r => r.id === Number(id))
  const embedUrl = `https://www.youtube.com/embed/${recipe.video_url.split('v=')[1]?.split('&')[0]}`

  return (
    <>
      <NavTop />
      <div className="recipe-name">
        <h1>{recipe.header}</h1>
      </div>

      <div className="video-container">
        <iframe
          width="360"
          height="240"
          src={embedUrl}
          title={recipe.header}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      <h3 className="recipe-ingredients-header">Ingredients</h3>
      <div className="ingredients">
        <ul>
          {recipe.ingredients.map((ingredient, index) => <li key={index}> {ingredient}</li>)}
        </ul>
      </div>

      <h3 className="recipe-steps-header">Procedure</h3>
      <div className="steps">
        <ol>
          {recipe.procedure.map((procedure, index) => <li key={index}>{procedure}</li>)}
        </ol>
      </div>
      <NavBot />
    </>
  )
}
export default Recipe
