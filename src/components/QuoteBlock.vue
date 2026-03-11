<template>
  <blockquote class="border-l-4 border-brown-700 pl-6 italic text-lg text-brown-800 bg-brown-50 py-4 px-6 rounded-r-lg shadow-md mb-6 hover:shadow-lg transition-shadow duration-300">
    {{ quote }}
  </blockquote>
</template>

<script setup>
defineProps({
  quote: String
})
</script>
