<template>
  <div class="min-h-screen bg-gradient-to-b from-cream via-beige to-brown-50 flex flex-col">
    <Navbar />
    <section class="max-w-3xl mx-auto py-12 px-4 flex-1">
      <h1 class="text-4xl md:text-5xl font-bold text-brown-900 mb-8">About Hijab</h1>
      <div class="mb-8">
        <p class="text-lg text-brown-700 mb-4">Hijab in Islam is more than a dress code—it's a symbol of faith, dignity, and devotion. It is an act of worship and a means of drawing closer to Allah (SWT).</p>
        <p class="text-lg text-brown-700 mb-4">The hijab represents modesty, privacy, and morality. It is a spiritual practice that reflects a Muslim woman's commitment to her faith and her Creator.</p>
      </div>
      <div class="grid md:grid-cols-2 gap-8 items-center mb-8">
        <img :src="hijabAboutImg" alt="About Hijab" class="rounded-lg shadow-lg object-cover w-full h-64" />
        <div>
          <h2 class="text-3xl font-semibold text-brown-800 mb-4">Spiritual Significance</h2>
          <p class="text-brown-700 mb-6">Wearing hijab is an act of obedience and love for Allah. It is a daily reminder of one's values and purpose.</p>
          <QuoteBlock quote="'O Prophet, tell your wives and your daughters and the women of the believers to bring down over themselves [part] of their outer garments.' (Quran 33:59)" />
        </div>
      </div>
      <div class="mt-8">
        <h2 class="text-3xl font-semibold text-brown-800 mb-4">Hadith</h2>
        <QuoteBlock quote="'Modesty is part of faith.' (Sahih Muslim)" />
      </div>
    </section>
    <Footer />
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
import QuoteBlock from '../components/QuoteBlock.vue'

// Use dynamic import for the image
const hijabAboutImg = new URL('@/assets/images/hijab-about.svg', import.meta.url).href
</script>
