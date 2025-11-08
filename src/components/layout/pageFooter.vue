<template>
  <footer class="bg-white text-white">
    <!--  Newsletter Section -->
    <div class="bg-gradient-to-r from-purple-600 via-red-700 to-yellow-600 py-8 rounded-t-2xl">
      <div class="container mx-auto px-4 text-center flex flex-col items-center justify-center">

        
        <div class="flex items-center justify-center gap-3 mb-6">
          <i class="fas fa-envelope text-3xl text-white"></i>
          <h3 class="text-xl md:text-2xl font-bold text-white">Subscribe to Newsletter</h3>
        </div>

        
        <div class="w-full max-w-sm mx-auto">
          <div class="flex rounded-full overflow-hidden">
            
            <input type="email"       placeholder="Enter your email" class="flex-1 px-4 py-3 text-gray-600 bg-white rounded-l-full focus:outline-none    focus:ring-0 hover:border hover:border-gray-800  focus:border focus:border-gray-800 transition-all duration-200 text-sm min-w-0 border border-transparent"
            />
            
            <button class="bg-red-600 text-white px-4 py-3 rounded-r-full flex items-center gap-1.5 font-medium text-sm whitespace-nowrap">
              Subscribe 
              <i class="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>

      </div>
    </div>

    
    <div class="bg-red-900 py-12">
      <div class="container mx-auto px-4">
        
        
        <div class="text-center mb-10">
          <img src="/logo1.png" class="h-20 inline-block" />
        </div>

        
        <div class="space-y-8 md:space-y-0 md:grid md:grid-cols-3 md:gap-8 text-sm">

          
          <div class="text-center md:text-left">
            <p class="font-bold text-white mb-2">ADDRESS</p>
            <p class="text-white/80 leading-relaxed text-xs md:text-sm">
              57/9, Artisan Center (4th floor), Panthapath,
              Dhaka-1205
            </p>
            <p class="font-bold text-white mt-4 mb-2">EMAIL</p>
            <p class="text-white/80 text-xs md:text-sm">info@sensohearingdhaka.com</p>
            <p class="font-bold text-white mt-4 mb-2">MOBILE</p>
            <p class="text-white/80 leading-relaxed text-xs md:text-sm">
              02-48114837, +8801322-926207,+8801731-008075
            </p>
          </div>

          
          <div class="text-center">
            <div class="space-y-6">
              <a href="#" class="block text-white font-semibold hover:underline transition text-sm">Hearing Aids</a>
              <a href="#" class="block text-white font-semibold hover:underline transition text-sm">Services</a>
              <a href="#" class="block text-white font-semibold hover:underline transition text-sm">FAQ</a>
              <a href="#" class="block text-white font-semibold hover:underline transition text-sm">Terms of Service</a>
              <a href="#" class="block text-white font-semibold hover:underline transition text-sm">Privacy Policy</a>
            </div>
          </div>

          
          <div class="text-center md:text-right">
            <p class="font-medium text-white mb-3 text-sm">Join us on social media</p>
            <div class="flex justify-center md:justify-end gap-3">
              <a href="https://www.facebook.com/sensobd" class="w-9 h-9 md:w-10 md:h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 transition">
                <i class="fab fa-facebook-f text-sm"></i>
              </a>
              <a href="#" class="w-9 h-9 md:w-10 md:h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 transition">
                <i class="fab fa-linkedin-in text-sm"></i>
              </a>
              <a href="#" class="w-9 h-9 md:w-10 md:h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 transition">
                <i class="fab fa-instagram text-sm"></i>
              </a>
              <a href="#" class="w-9 h-9 md:w-10 md:h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 transition">
                <i class="fab fa-twitter text-sm"></i>
              </a>
              <a href="#" class="w-9 h-9 md:w-10 md:h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 transition">
                <i class="fab fa-youtube text-sm"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- Copyright -->
        <div class="mt-10 pt-6 border-t border-white/20 text-center text-xs md:text-sm">
          <p class="text-white/700">Copyright ©2025, Senso Hearing Center</p>
          <p class="text-white/700 mt-1 flex items-center justify-center gap-2">
            Developed by: 
            <img src="/bird.png" class="h-5 inline-block" alt="NedBud Infosy" />
            <span class="font-medium">NedBud Infosy</span>
          </p>
        </div>
      </div>
    </div>

    <!-- Scroll to Top -->
    <button 
      @click="scrollToTop" 
      class="fixed bottom-6 right-6 bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition z-50"
    >
      <i class="fas fa-arrow-up"></i>
    </button>
  </footer>
</template>

<script setup>
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>
