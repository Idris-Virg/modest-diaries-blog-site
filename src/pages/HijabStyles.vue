<template>
  <div class="min-h-screen bg-gradient-to-b from-cream via-beige to-brown-50 flex flex-col">
    <Navbar />
    <section class="max-w-5xl mx-auto py-12 px-4 flex-1">
      <h1 class="text-4xl md:text-5xl font-bold text-brown-900 mb-12">Hijab Styles</h1>
      <HijabGallery />
    </section>
    <Footer />
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
import HijabGallery from '../components/HijabGallery.vue'
</script>
