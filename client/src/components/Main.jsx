import React from "react";

import ClaudeRecipe from "./ClaudeRecipe";
import IngredientsList from "./IngredientsList";

import { getRecipeFromGroq } from "../utils/ai.js";

export default function Main() {
  const [ingredients, setIngredients] = React.useState([]);

  function addIngredient(formData) {
    const input = formData.get("ingredient");
    const newIngredient = input?.trim();

    if (!newIngredient) {
      alert("Please enter an ingredient");
      return;
    }

    setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
  }

  const [recipe, setRecipe] = React.useState("");

  async function getRecipe() {
    const recipeMarkdown = await getRecipeFromGroq(ingredients);
    setRecipe(recipeMarkdown);
  }

  return (
    <main className="main">
      <form className="add-ingredient-form" action={addIngredient}>
        <input
          type="text"
          placeholder="e.g. flour"
          aria-label="Add ingredient"
          id="ingredient"
          name="ingredient"
        />
        <button>Add ingredient</button>
      </form>

      {ingredients.length > 0 && (
        <IngredientsList ingredients={ingredients} getRecipe={getRecipe} />
      )}

      {recipe && <ClaudeRecipe recipe={recipe} />}
    </main>
  );
}
