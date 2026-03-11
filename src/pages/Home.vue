<template>
  <div class="min-h-screen bg-gradient-to-b from-cream via-beige to-brown-50 flex flex-col">
    <Navbar />
    <HeroSection />
    <section class="max-w-3xl mx-auto py-12 px-4 text-center">
      <h2 class="text-3xl font-semibold mb-4 text-brown-800">What is Hijab?</h2>
      <p class="mb-8 text-lg text-brown-700">Hijab is a symbol of faith, dignity, and devotion. It represents a commitment to modesty and spiritual values in Islam.</p>
      <h2 class="text-3xl font-semibold mb-4 text-brown-800">Why Modesty Matters</h2>
      <p class="mb-8 text-lg text-brown-700">Modesty is a core value in Islam, guiding both men and women to conduct themselves with dignity, humility, and respect.</p>
      <h2 class="text-3xl font-semibold mb-4 text-brown-800">Quranic Guidance</h2>
      <QuoteBlock :quote="quranQuote" />
    </section>
    <Footer />
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
import HeroSection from '../components/HeroSection.vue'
import QuoteBlock from '../components/QuoteBlock.vue'

const quranQuote = `"And tell the believing women to lower their gaze and guard their private parts and not expose their adornment except that which [necessarily] appears thereof..." (Quran 24:31)`
</script>
