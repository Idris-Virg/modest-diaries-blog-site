<template>
  <nav class="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg transition-shadow duration-300 hover:shadow-2xl">
    <div class="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
      <router-link to="/" class="font-bold text-2xl text-brown-800 tracking-widest hover:text-brown-600 transition-colors">
        Modest Diaries
      </router-link>
      <ul class="hidden md:flex gap-8 text-lg text-brown-700 font-medium">
        <li><router-link to="/" class="hover:text-brown-900 hover:underline underline-offset-4 transition-all">Home</router-link></li>
        <li><router-link to="/about-hijab" class="hover:text-brown-900 hover:underline underline-offset-4 transition-all">About Hijab</router-link></li>
        <li><router-link to="/modesty" class="hover:text-brown-900 hover:underline underline-offset-4 transition-all">Modesty</router-link></li>
        <li><router-link to="/quran-hadith" class="hover:text-brown-900 hover:underline underline-offset-4 transition-all">Quran & Hadith</router-link></li>
        <li><router-link to="/hijab-styles" class="hover:text-brown-900 hover:underline underline-offset-4 transition-all">Hijab Styles</router-link></li>
        <li><router-link to="/blog" class="hover:text-brown-900 hover:underline underline-offset-4 transition-all">Blog</router-link></li>
      </ul>
      <div class="md:hidden flex flex-col gap-1 cursor-pointer">
        <div class="w-6 h-1 bg-brown-700 rounded"></div>
        <div class="w-6 h-1 bg-brown-700 rounded"></div>
        <div class="w-6 h-1 bg-brown-700 rounded"></div>
      </div>
    </div>
  </nav>
</template>

<script setup>
// Navbar for Modest Diaries
</script>
