<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto animate-modal-appear">
      <div class="sticky top-0 bg-gradient-to-r from-brown-700 to-brown-800 text-white p-6 flex justify-between items-start">
        <h2 class="text-2xl font-bold" style="color: white !important;">{{ title }}</h2>
        <button @click="closeModal" class="text-white hover:text-gray-200 text-2xl font-bold leading-none">×</button>
      </div>
      <div class="p-6 text-brown-700 leading-relaxed whitespace-pre-wrap">
        {{ content }}
      </div>
      <div class="bg-gray-100 p-4 text-right border-t sticky bottom-0">
        <button @click="closeModal" class="bg-brown-700 hover:bg-brown-800 text-white font-semibold py-2 px-6 rounded-full transition-all duration-300">Close</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isOpen: Boolean,
  title: String,
  content: String
})

const emit = defineEmits(['close'])

const closeModal = () => {
  emit('close')
}
</script>

<style scoped>
h2 {
  color: white !important;
}

@keyframes modalAppear {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-modal-appear {
  animation: modalAppear 0.3s ease-out;
}
</style>
