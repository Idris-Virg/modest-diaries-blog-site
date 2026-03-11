<template>
  <div class="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
    <div v-for="style in styles" :key="style.name" class="bg-white rounded-lg shadow-md overflow-hidden flex flex-col items-center hover:shadow-xl hover:scale-105 transition-all duration-300 group cursor-pointer border border-brown-100">
      <div class="relative w-full h-56 overflow-hidden">
        <img :src="style.img" :alt="style.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
        <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
      </div>
      <div class="text-center py-4 px-3">
        <div class="text-lg font-semibold text-brown-800">{{ style.name }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import classic from '@/assets/images/hijab-classic.jpg'
import khimar from '@/assets/images/Khimar.jpg'
import shayla from '@/assets/images/shayla.jpg'
import chador from '@/assets/images/chador.jpg'
import niqab from '@/assets/images/niqab.jpg'

const styles = [
  { name: 'Classic Hijab', img: classic },
  { name: 'Khimar', img: khimar },
  { name: 'Shayla', img: shayla },
  { name: 'Chador', img: chador },
  { name: 'Niqab', img: niqab },
]
</script>
