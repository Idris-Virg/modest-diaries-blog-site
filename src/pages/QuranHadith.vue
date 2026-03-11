<template>
  <div class="min-h-screen bg-gradient-to-b from-cream via-beige to-brown-50 flex flex-col">
    <Navbar />
    <section class="max-w-3xl mx-auto py-12 px-4 flex-1">
      <h1 class="text-4xl md:text-5xl font-bold text-brown-900 mb-12">Quran & Hadith</h1>
      <QuoteBlock quote="'And tell the believing women to lower their gaze and guard their private parts and not expose their adornment except that which [necessarily] appears thereof...' (Quran 24:31)" />
      <QuoteBlock quote="'O Prophet, tell your wives and your daughters and the women of the believers to bring down over themselves [part] of their outer garments.' (Quran 33:59)" />
      <QuoteBlock quote="'Modesty is part of faith.' (Sahih Muslim)" />
    </section>
    <Footer />
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
import QuoteBlock from '../components/QuoteBlock.vue'
</script>
