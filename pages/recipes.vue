<script setup lang="ts">
import RecipeForm from '~/components/RecipeForm.vue'
import { useRecipes } from '~/composables/useRecipes'
import { ref, onMounted } from 'vue'

const { recipes, fetchRecipes, addRecipe, updateRecipe, deleteRecipe, loading } = useRecipes()
onMounted(fetchRecipes)

const editingRecipe = ref<any|null>(null)

const startEdit = (recipe: any) => {
  editingRecipe.value = { ...recipe }
}

const saveEdit = async (data: any) => {
  if (editingRecipe.value) {
    await updateRecipe(editingRecipe.value.id, data)
    editingRecipe.value = null
  }
}
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Recipes</h1>

    <!-- ฟอร์มเพิ่ม -->
    <RecipeForm v-if="!editingRecipe" @submit="addRecipe" />

    <!-- ฟอร์มแก้ไข -->
    <div v-else>
      <h2 class="text-xl mb-2">Edit Recipe</h2>
      <RecipeForm :initialRecipe="editingRecipe" @submit="saveEdit" />
    </div>

    <div v-if="loading">Loading...</div>

    <!-- แสดงข้อมูล -->
    <ul>
      <li v-for="recipe in recipes" :key="recipe.id" class="mb-2">
        <strong>{{ recipe.title }}</strong> - {{ recipe.ingredients }}
        <button @click="startEdit(recipe)" class="bg-yellow-500 text-white px-2 py-1 ml-2">Edit</button>
        <button @click="deleteRecipe(recipe.id)" class="bg-red-500 text-white px-2 py-1 ml-2">Delete</button>
      </li>
    </ul>
  </div>
</template>
