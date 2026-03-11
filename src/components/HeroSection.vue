<template>
  <section class="relative h-96 flex items-center justify-center bg-gradient-to-br from-cyan-100 via-cyan-200 to-cyan-300 overflow-hidden">
    <img src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1200&h=400&fit=crop" alt="Ocean Background" class="absolute inset-0 w-full h-full object-cover opacity-80 animate-ocean-drift" />
    <div class="relative z-10 text-center px-4">
      <h1 class="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">Modest Diaries</h1>
      <h2 class="text-xl md:text-2xl text-white mb-8 font-medium drop-shadow-lg">Celebrating the Beauty of Modesty in Islam</h2>
      <router-link to="/about-hijab" class="inline-block bg-white hover:bg-gray-100 text-brown-700 font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">Learn About Hijab</router-link>
    </div>
    <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black opacity-20 pointer-events-none"></div>
  </section>
</template>

<script setup>
// Hero section for Modest Diaries
</script>

<style scoped>
@keyframes oceanDrift {
  0% {
    transform: scale(1.05) translateY(0px);
  }
  50% {
    transform: scale(1.05) translateY(-10px);
  }
  100% {
    transform: scale(1.05) translateY(0px);
  }
}

.animate-ocean-drift {
  animation: oceanDrift 6s ease-in-out infinite;
}
</style>
