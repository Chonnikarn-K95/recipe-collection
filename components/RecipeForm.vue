<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{ initialRecipe?: any }>()
const emit = defineEmits(['submit'])

const title = ref('')
const ingredients = ref('')
const steps = ref('')

// โหลดค่าเมื่อแก้ไข
watch(() => props.initialRecipe, (val) => {
  if (val) {
    title.value = val.title
    ingredients.value = val.ingredients
    steps.value = val.steps
  }
}, { immediate: true })

const handleSubmit = () => {
  emit('submit', {
    title: title.value,
    ingredients: ingredients.value,
    steps: steps.value
  })
  title.value = ''
  ingredients.value = ''
  steps.value = ''
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-2 mb-4">
    <input v-model="title" placeholder="Title" class="border p-2 w-full" />
    <input v-model="ingredients" placeholder="Ingredients" class="border p-2 w-full" />
    <input v-model="steps" placeholder="Steps" class="border p-2 w-full" />
    <button type="submit" class="bg-blue-500 text-white px-4 py-2">Save</button>
  </form>
</template>
