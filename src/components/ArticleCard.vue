<template>
  <div class="bg-white rounded-lg shadow-md p-6 flex flex-col h-full hover:shadow-xl hover:scale-105 transition-all duration-300 border border-brown-100">
    <h2 class="text-xl font-semibold text-brown-800 mb-3">{{ title }}</h2>
    <p class="text-brown-700 mb-6 flex-grow">{{ summary }}</p>
    <button @click="openArticle" class="bg-brown-700 hover:bg-brown-800 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 w-full">
      Click for more
    </button>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  summary: String
})

const emit = defineEmits(['open-modal'])

const openArticle = () => {
  emit('open-modal')
}
</script>
