<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-bio-green-50 to-bio-blue-50 py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Our <span class="text-bio-green-600">Products</span>
          </h1>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our range of plant-based wellness solutions designed to support your health and well-being
          </p>
        </div>
      </div>
    </section>

    <!-- Product Categories -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-wrap justify-center gap-4 mb-12">
          <button 
            @click="selectedCategory = 'all'"
            class="px-6 py-2 rounded-full text-sm font-medium transition-colors"
            :class="selectedCategory === 'all' 
              ? 'bg-bio-green-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          >
            All Products
          </button>
          <button 
            @click="selectedCategory = 'Ointments'"
            class="px-6 py-2 rounded-full text-sm font-medium transition-colors"
            :class="selectedCategory === 'Ointments' 
              ? 'bg-bio-green-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          >
            Ointments
          </button>
          <button 
            @click="selectedCategory = 'Gels'"
            class="px-6 py-2 rounded-full text-sm font-medium transition-colors"
            :class="selectedCategory === 'Gels' 
              ? 'bg-bio-green-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          >
            Gels
          </button>
          <button 
            @click="selectedCategory = 'Body Care'"
            class="px-6 py-2 rounded-full text-sm font-medium transition-colors"
            :class="selectedCategory === 'Body Care' 
              ? 'bg-bio-green-600 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          >
            Body Care
          </button>
        </div>

        <!-- Available Products -->
        <div v-if="filteredAvailableProducts.length > 0" class="mb-16">
          <h2 class="text-2xl font-bold text-gray-900 mb-8">Available Now</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div 
              v-for="product in filteredAvailableProducts" 
              :key="product.id"
              class="card hover:shadow-xl transition-shadow duration-300"
            >
              <div class="aspect-square bg-gradient-to-br from-bio-green-100 to-bio-green-200 rounded-lg mb-4 flex items-center justify-center">
                <div class="text-center">
                  <div class="w-16 h-16 bg-bio-green-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                    </svg>
                  </div>
                  <p class="text-sm text-bio-green-700 font-medium">Plant-Based</p>
                </div>
              </div>
              <div class="mb-4">
                <span class="inline-block bg-bio-green-100 text-bio-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {{ product.category }}
                </span>
              </div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ product.name }}</h3>
              <p class="text-gray-600 mb-4">{{ product.description }}</p>
              
              <!-- Key Benefits -->
              <div class="mb-4">
                <h4 class="text-sm font-medium text-gray-900 mb-2">Key Benefits:</h4>
                <ul class="text-sm text-gray-600 space-y-1">
                  <li v-for="benefit in product.benefits.slice(0, 3)" :key="benefit" class="flex items-center">
                    <svg class="w-4 h-4 text-bio-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                    </svg>
                    {{ benefit }}
                  </li>
                </ul>
              </div>

              <div class="flex items-center justify-between">
                <span class="text-2xl font-bold text-bio-green-600">${{ product.price }}</span>
                <router-link 
                  :to="`/products/${product.id}`" 
                  class="btn-primary"
                >
                  View Details
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- Coming Soon Products -->
        <div v-if="filteredComingSoonProducts.length > 0">
          <h2 class="text-2xl font-bold text-gray-900 mb-8">Coming Soon</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div 
              v-for="product in filteredComingSoonProducts" 
              :key="product.id"
              class="card relative overflow-hidden"
            >
              <div class="absolute top-4 right-4 bg-bio-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                Coming Soon
              </div>
              <div class="aspect-square bg-gradient-to-br from-bio-orange-100 to-bio-orange-200 rounded-lg mb-4 flex items-center justify-center">
                <div class="text-center">
                  <div class="w-16 h-16 bg-bio-orange-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
                    </svg>
                  </div>
                  <p class="text-sm text-bio-orange-700 font-medium">New Product</p>
                </div>
              </div>
              <div class="mb-4">
                <span class="inline-block bg-bio-orange-100 text-bio-orange-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {{ product.category }}
                </span>
              </div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ product.name }}</h3>
              <p class="text-gray-600 mb-4">{{ product.description }}</p>
              
              <!-- Key Benefits -->
              <div class="mb-4">
                <h4 class="text-sm font-medium text-gray-900 mb-2">Key Benefits:</h4>
                <ul class="text-sm text-gray-600 space-y-1">
                  <li v-for="benefit in product.benefits.slice(0, 3)" :key="benefit" class="flex items-center">
                    <svg class="w-4 h-4 text-bio-orange-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                    </svg>
                    {{ benefit }}
                  </li>
                </ul>
              </div>

              <div class="flex items-center justify-between">
                <span class="text-2xl font-bold text-bio-orange-600">${{ product.price }}</span>
                <button class="bg-gray-300 text-gray-500 px-4 py-2 rounded-lg cursor-not-allowed">
                  Coming Soon
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- No Products Message -->
        <div v-if="filteredAvailableProducts.length === 0 && filteredComingSoonProducts.length === 0" class="text-center py-12">
          <div class="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg class="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
            </svg>
          </div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">No products found</h3>
          <p class="text-gray-600">Try selecting a different category or check back soon for new products.</p>
        </div>
      </div>
    </section>

    <!-- Why Choose Our Products -->
    <section class="py-20 bg-gradient-to-r from-bio-brown-50 to-bio-orange-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Our Products?
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Our commitment to quality, safety, and effectiveness sets us apart
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="w-16 h-16 bg-bio-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg class="w-8 h-8 text-bio-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Clinically Tested</h3>
            <p class="text-gray-600">All products undergo rigorous testing for safety and effectiveness</p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-bio-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg class="w-8 h-8 text-bio-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">100% Natural</h3>
            <p class="text-gray-600">Made with pure plant-based ingredients and natural extracts</p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-bio-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg class="w-8 h-8 text-bio-orange-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Eco-Friendly</h3>
            <p class="text-gray-600">Sustainable packaging and environmentally conscious manufacturing</p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-bio-brown-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg class="w-8 h-8 text-bio-brown-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Expert Support</h3>
            <p class="text-gray-600">Dedicated customer support and wellness guidance</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-to-r from-bio-green-600 to-bio-green-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Experience Natural Wellness?
        </h2>
        <p class="text-xl text-bio-green-100 mb-8 max-w-3xl mx-auto">
          Join thousands of satisfied customers who trust GlobalHealth Bio Tech for their wellness needs
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link to="/contact" class="bg-white text-bio-green-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg text-lg transition-colors">
            Contact Us
          </router-link>
          <router-link to="/about" class="border-2 border-white text-white hover:bg-white hover:text-bio-green-600 font-medium py-3 px-8 rounded-lg text-lg transition-colors">
            Learn More
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useProductsStore } from '@/stores/products'

const productsStore = useProductsStore()
const { availableProducts, comingSoonProducts } = productsStore

const selectedCategory = ref('all')

const filteredAvailableProducts = computed(() => {
  if (selectedCategory.value === 'all') {
    return availableProducts
  }
  return availableProducts.filter(product => product.category === selectedCategory.value)
})

const filteredComingSoonProducts = computed(() => {
  if (selectedCategory.value === 'all') {
    return comingSoonProducts
  }
  return comingSoonProducts.filter(product => product.category === selectedCategory.value)
})
</script>
