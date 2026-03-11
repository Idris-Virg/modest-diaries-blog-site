<template>
  <div class="min-h-screen bg-gradient-to-b from-cream via-beige to-brown-50 flex flex-col">
    <Navbar />
    <section class="max-w-4xl mx-auto py-12 px-4 flex-1">
      <h1 class="text-4xl md:text-5xl font-bold text-brown-900 mb-12">The Importance of Modesty</h1>
      <div class="grid md:grid-cols-3 gap-8">
        <div class="bg-white rounded-lg shadow-md p-6 flex flex-col items-center hover:shadow-xl hover:scale-105 transition-all duration-300 border border-brown-100">
          <h2 class="text-2xl font-semibold text-brown-800 mb-4">For Women</h2>
          <p class="text-brown-700 text-center">Modesty in dress, speech, and behavior is a sign of dignity and self-respect. It protects and honors women in society.</p>
        </div>
        <div class="bg-white rounded-lg shadow-md p-6 flex flex-col items-center hover:shadow-xl hover:scale-105 transition-all duration-300 border border-brown-100">
          <h2 class="text-2xl font-semibold text-brown-800 mb-4">For Men</h2>
          <p class="text-brown-700 text-center">Islam teaches men to lower their gaze, act with humility, and dress modestly. Modesty is a virtue for all believers.</p>
        </div>
        <div class="bg-white rounded-lg shadow-md p-6 flex flex-col items-center hover:shadow-xl hover:scale-105 transition-all duration-300 border border-brown-100">
          <h2 class="text-2xl font-semibold text-brown-800 mb-4">Benefits</h2>
          <p class="text-brown-700 text-center">A modest lifestyle brings peace, self-worth, and spiritual growth. It fosters respect and harmony in society.</p>
        </div>
      </div>
    </section>
    <Footer />
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
</script>
