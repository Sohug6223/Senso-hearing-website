<template>
  <div>
    
    <div class="relative w-full pt-20 md:pt-24 lg:pt-28">
      <img 
        src="/banner.png" 
        alt="" 
        class="w-full h-auto object-cover"
        style="max-height: 80vh;"
      />

      <div class="absolute bottom-8 right-8 lg:bottom-12 lg:right-20 hidden lg:block">
        <a 
          href="#contact" 
          class="inline-flex items-center gap-2 bg-white text-gray-800 px-5 py-2 rounded-full shadow-lg font-medium text-sm lg:text-base hover:bg-red-700 hover:text-white hover:border-2 hover:border-white transition-all duration-300"
        >
          Contact Us
        </a>
      </div>
    </div>

    <!-- 2. Best Selling Product -->
    <section class="bg-red-700 py-12 md:py-16 text-white">
      <div class="container mx-auto px-4 text-center">

        
        <div 
          class="group inline-block mb-4 md:mb-6"
          @mouseenter="isHovered = true"
          @mouseleave="isHovered = false"
        >
          <h2 class="perspective-1000">
            <span 
              class="inline-block bg-red-700 px-6 py-3 rounded-xl border-2 border-white shadow-lg font-bold text-xl md:text-2xl lg:text-3xl transition-all duration-700 ease-out group-hover:rotate-x-12 group-hover:-rotate-y-9 
              group-hover:translate-z-10 group-hover:shadow-2xl origin-bottom-left">

              <span class="text-black md:text-white transition-colors duration-500">
                Best Selling
              </span>
              <span class="text-white transition-colors duration-500">
                Products
              </span>
            </span>
          </h2>
        </div>

        
        <div :class="[ 'transition-all duration-700', isHovered ? 'translate-y-6 opacity-90' : '' ]">
          <p class="text-sm md:text-base max-w-2xl mx-auto mb-6 md:mb-8 leading-relaxed">
            Bestselling products excel with innovation, quality, and consumer love. They captivate, inspire, and enhance lives. The epitome of excellence, they leave a lasting impression, making our lives better in every way.
          </p>

          
          <div class="overflow-hidden">
            <div 
              ref="slider" 
              class="flex transition-transform duration-1000 ease-in-out"
              :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
              @transitionend="handleTransitionEnd"
            >
              
              <div class="shrink-0 w-full px-2">
                <div class="bg-white rounded-xl shadow-lg p-4">
                  <img src="/pic1.png" alt="" class="w-full h-48 md:h-56 lg:h-64 object-contain rounded-lg mb-3" />
                  <h3 class="text-base md:text-lg font-semibold text-gray-800 mb-1">Resound Key 298 Hearing Aid</h3>
                  <p class="text-xs text-gray-600 mb-2 line-clamp-2">Advanced features for mild to severe hearing loss...</p>
                  <button class="w-full bg-green-700 text-white py-2 rounded-md text-xs font-medium hover:opacity-90 transition">
                    Show More
                  </button>
                </div>
              </div>

              
              <div class="shrink-0 w-full px-2">
                <div class="bg-white rounded-xl shadow-lg p-4">
                  <img src="/pic2.png" alt="" class="w-full h-48 md:h-56 lg:h-64 object-contain rounded-lg mb-3" />
                  <h3 class="text-base md:text-lg font-semibold text-gray-800 mb-1">Resound Key 361 Hearing Aid</h3>
                  <p class="text-xs text-gray-600 mb-2 line-clamp-2">Advanced features for mild to severe hearing loss...</p>
                  <button class="w-full bg-yellow-600 text-white py-2 rounded-md text-xs font-medium hover:opacity-90 transition">
                    Show More
                  </button>
                </div>
              </div>

              
              <div class="shrink-0 w-full px-2">
                <div class="bg-white rounded-xl shadow-lg p-4">
                  <img src="/pic3.png" alt="" class="w-full h-48 md:h-56 lg:h-64 object-contain rounded-lg mb-3" />
                  <h3 class="text-base md:text-lg font-semibold text-gray-800 mb-1">Resound Key 398 Hearing Aid</h3>
                  <p class="text-xs text-gray-600 mb-2 line-clamp-2">Advanced features for mild to severe hearing loss...</p>
                  <button class="w-full bg-red-700 text-white py-2 rounded-md text-xs font-medium hover:opacity-90 transition">
                    Show More
                  </button>
                </div>
              </div>

              
              <div class="shrink-0 w-full px-2">
                <div class="bg-white rounded-xl shadow-lg p-4">
                  <img src="/pic4.png" alt="" class="w-full h-48 md:h-56 lg:h-64 object-contain rounded-lg mb-3" />
                  <h3 class="text-base md:text-lg font-semibold text-gray-800 mb-1">Resound Key 277 Hearing Aid</h3>
                  <p class="text-xs text-gray-600 mb-2 line-clamp-2">Advanced features for mild to severe hearing loss...</p>
                  <button class="w-full bg-gray-600 text-white py-2 rounded-md text-xs font-medium hover:opacity-90 transition">
                    Show More
                  </button>
                </div>
              </div>

              
              <div class="shrink-0 w-full px-2">
                <div class="bg-white rounded-xl shadow-lg p-4">
                  <img src="/pic5.png" alt="" class="w-full h-48 md:h-56 lg:h-64 object-contain rounded-lg mb-3" />
                  <h3 class="text-base md:text-lg font-semibold text-gray-800 mb-1">Resound Key 362 Hearing Aid</h3>
                  <p class="text-xs text-gray-600 mb-2 line-clamp-2">Advanced features for mild to severe hearing loss...</p>
                  <button class="w-full bg-green-600 text-white py-2 rounded-md text-xs font-medium hover:opacity-90 transition">
                    Show More
                  </button>
                </div>
              </div>

              
              <div class="shrink-0 w-full px-2">
                <div class="bg-white rounded-xl shadow-lg p-4">
                  <img src="/pic6.png" alt="" class="w-full h-48 md:h-56 lg:h-64 object-contain rounded-lg mb-3" />
                  <h3 class="text-base md:text-lg font-semibold text-gray-800 mb-1">Resound Key 461 Hearing Aid</h3>
                  <p class="text-xs text-gray-600 mb-2 line-clamp-2">Advanced features for mild to severe hearing loss...</p>
                  <button class="w-full bg-yellow-600  text-white py-2 rounded-md text-xs font-medium hover:opacity-90 transition">
                    Show More
                  </button>
                </div>
              </div>

              
              <div class="shrink-0 w-full px-2">
                <div class="bg-white rounded-xl shadow-lg p-4">
                  <img src="/pic1.png" alt="" class="w-full h-48 md:h-56 lg:h-64 object-contain rounded-lg mb-3" />
                  <h3 class="text-base md:text-lg font-semibold text-gray-800 mb-1">Resound Key 298 Hearing Aid</h3>
                  <p class="text-xs text-gray-600 mb-2 line-clamp-2">Advanced features for mild to severe hearing loss...</p>
                  <button class="w-full bg-red-600 text-white py-2 rounded-md text-xs font-medium hover:opacity-90 transition">
                    Show More
                  </button>
                </div>
              </div>

              
              <div class="shrink-0 w-full px-2">
                <div class="bg-white rounded-xl shadow-lg p-4">
                  <img src="/pic2.png" alt="" class="w-full h-48 md:h-56 lg:h-64 object-contain rounded-lg mb-3" />
                  <h3 class="text-base md:text-lg font-semibold text-gray-800 mb-1">Resound Key 361 Hearing Aid</h3>
                  <p class="text-xs text-gray-600 mb-2 line-clamp-2">Advanced features for mild to severe hearing loss...</p>
                  <button class="w-full bg-blue-500 text-white py-2 rounded-md text-xs font-medium hover:opacity-90 transition">
                    Show More
                  </button>
                </div>
              </div>
            </div>
          </div>

          
          <div class="mt-8 md:mt-10">
            
            <router-link 
              to="/hearing-aids" 
              class="inline-flex items-center justify-center gap-2  bg-white/70 text-black px-6 py-3 rounded-xl border-2 border-transparent shadow-lg font-bold text-sm md:text-base transition-all duration-500 ease-out hover:bg-red-700 hover:text-white hover:border-white hover:shadow-xl"
            >
              All Products
            </router-link>

          </div>
        </div>
      </div>
    </section>

    
    <section class="py-16 md:py-20 bg-gray-50">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-4 leading-tight">
          We are an authorized partner of the world's leading hearing aid brands.
        </h2>
        <p class="text-red-600 text-sm md:text-base mb-12">
          Feel the difference! Take a free trial today
        </p>

        
        <div class="max-w-xs md:max-w-sm mx-auto">
          <div 
            class="group bg-white rounded-2xl shadow-lg p-4 md:p-6 transition-all duration-300 border-4 border-transparent hover:border-red-600 hover:shadow-2xl"
          >
            <img 
              src="/asset 7.png" 
              alt="" 
              class="w-full h-auto object-contain max-h-32 md:max-h-40"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isHovered = ref(false)
const currentIndex = ref(0)
const slider = ref(null)
let timeout = null

const TOTAL_SLIDES = 6

const nextSlide = () => {
  currentIndex.value += 1
}

const handleTransitionEnd = () => {
  if (currentIndex.value >= TOTAL_SLIDES) {
    slider.value.style.transition = 'none'
    currentIndex.value = currentIndex.value - TOTAL_SLIDES
    void slider.value.offsetHeight
    slider.value.style.transition = 'transform 1s ease-in-out'
  }
  clearTimeout(timeout)
  timeout = setTimeout(nextSlide, 3000)
}

onMounted(() => {
  timeout = setTimeout(nextSlide, 3000)
})

onUnmounted(() => {
  if (timeout) clearTimeout(timeout)
})
</script>

<style scoped>

.perspective-1000 { perspective: 1000px; }


.rotate-x-12 { transform: rotateX(12deg); }
.-rotate-y-6 { transform: rotateY(-6deg); }
.translate-z-10 { transform: translateZ(10px); }
.origin-bottom-left { transform-origin: bottom left; }

@media (max-width: 1023px) {
  .lg\\:block { display: none !important; }
}


@media (min-width: 640px) {
  .flex > div { width: 50% !important; }
}
@media (min-width: 1024px) {
  .flex > div { width: 25% !important; }
}
</style>