import { ref } from 'vue'

export function useRecipes() {
  const recipes = ref<any[]>([])
  const loading = ref(false)
  const API_URL = 'http://localhost:3001/recipes'

  const fetchRecipes = async () => {
    loading.value = true
    const res = await fetch(API_URL)
    recipes.value = await res.json()
    loading.value = false
  }

  const addRecipe = async (recipe: any) => {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(recipe)
    })
    await fetchRecipes()
  }

  const updateRecipe = async (id: number, recipe: any) => {
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(recipe)
    })
    await fetchRecipes()
  }

  const deleteRecipe = async (id: number) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    await fetchRecipes()
  }

  return { recipes, fetchRecipes, addRecipe, updateRecipe, deleteRecipe, loading }
}
