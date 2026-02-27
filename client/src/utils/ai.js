export async function getRecipeFromGroq(ingredientsArr) {
  const response = await fetch("http://localhost:4000/api/recipe", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ingredients: ingredientsArr,
    }),
  });

  const data = await response.json();

  return data.recipe;
}
