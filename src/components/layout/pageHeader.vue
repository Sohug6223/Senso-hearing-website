<template>
  
  <header 
    class="fixed top-0 left-0 right-0 z-50 shadow-sm transition-all duration-300"
    :class="{'bg-white shadow-xl': isScrolled, 
      'bg-white/90 backdrop-blur-sm': !isScrolled 
    }"
  >
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-center md:justify-between relative py-3">

        <!-- Logo -->
        <div class="flex items-center justify-center md:justify-start space-x-4">
          <router-link to="/" class="flex items-center">
            <img 
              src="/logo.png" 
              alt="Senso Logo"
              class="w-auto h-14 md:h-16 lg:h-18 object-contain transition-all duration-300"
              :class="{ 'h-12 md:h-14': isScrolled }"
            />
          </router-link>
        </div>

        <!-- Desktop Menu -->
        <nav class="hidden md:flex items-center space-x-5 lg:space-x-6">
          <router-link to="/" class="text-gray-900 hover:text-red-600 transition-colors text-base lg:text-lg font-semibold">
            Home
          </router-link>
          
          <router-link to="/hearing-aids" class="text-gray-900 hover:text-red-600 transition-colors text-base lg:text-lg font-semibold">
            Hearing Aids
          </router-link>
          
          <router-link to="/about" class="text-gray-900 hover:text-red-600 transition-colors text-base lg:text-lg font-semibold">
            About us
          </router-link>
          
          <router-link to="/services" class="text-gray-900 hover:text-red-600 transition-colors text-base lg:text-lg font-semibold">
            Service
          </router-link>
          
          <router-link to="/contact" class="text-gray-900 hover:text-red-600 transition-colors text-base lg:text-lg font-semibold">
            Contact us
          </router-link>
          
          <router-link to="/appointment" 
            class="bg-red-700 text-white px-4 py-2 rounded-md hover:scale-110 transition-all duration-300 shadow-md text-base lg:text-lg font-semibold"
          >
            Book An Appointment
          </router-link>
        </nav>

        <!-- Mobile Menu Button -->
        <div class="md:hidden absolute left-0">
          <button 
            @click="isMobileMenuOpen = !isMobileMenuOpen" 
            class="p-2 text-gray-800 hover:bg-gray-200 rounded transition-all duration-200"
          >
            <i v-if="!isMobileMenuOpen" class="fas fa-bars text-xl"></i>
            <i v-else class="fa-solid fa-x text-xl"></i>
          </button>
        </div>

      </div>

      <!-- Mobile Menu Dropdown -->
      <div 
        v-if="isMobileMenuOpen" 
        class="md:hidden bg-white shadow-lg border-t border-gray-200 rounded-b-xl mt-2"
      >
        <div class="px-4 py-3 space-y-1">
          <router-link to="/" class="block bg-red-600 text-white py-2 px-4 rounded-lg font-medium text-base">
            Home
          </router-link>
          
          <router-link to="/hearing-aids" class="block text-gray-900 font-medium hover:bg-red-600 hover:text-white py-2 px-4 rounded-lg transition text-base">
            Hearing Aids
          </router-link>
          
          <router-link to="/about" class="block text-gray-900 font-medium hover:bg-red-600 hover:text-white py-2 px-4 rounded-lg transition text-base">
            About us
          </router-link>
          
          <router-link to="/services" class="block text-gray-900 font-medium hover:bg-red-600 hover:text-white py-2 px-4 rounded-lg transition text-base">
            Service
          </router-link>
          
          <router-link to="/contact" class="block text-gray-900 font-medium hover:bg-red-600 hover:text-white py-2 px-4 rounded-lg transition text-base">
            Contact us
          </router-link>
          
          <router-link to="/appointment" 
            class="block bg-red-600 text-white text-center py-2.5 mt-3 rounded-lg hover:bg-red-700 hover:scale-110 transition-all duration-300 font-medium text-base shadow-sm mx-auto w-fit px-6"
          >
            Book An Appointment
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
header {
  backdrop-filter: blur(8px);
}
</style>