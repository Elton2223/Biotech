<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-bio-green-50 to-bio-blue-50 py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Plant-Based
              <span class="text-bio-green-600">Wellness</span>
              Solutions
            </h1>
            <p class="text-xl text-gray-600 mb-8 leading-relaxed">
              Discover the power of nature with GlobalHealth Bio Tech's premium plant-based ointments and skincare products. 
              Formulated with care for your joints, muscles, and overall well-being.
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <router-link to="/products" class="btn-primary text-lg px-8 py-3">
                Explore Products
              </router-link>
              <router-link to="/about" class="btn-outline text-lg px-8 py-3">
                Learn More
              </router-link>
            </div>
          </div>
          <div class="relative">
            <div class="bg-gradient-to-br from-bio-green-400 to-bio-green-600 rounded-2xl p-8 text-white">
              <div class="text-center">
                <div class="w-24 h-24 bg-white bg-opacity-20 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg class="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                  </svg>
                </div>
                <h3 class="text-2xl font-bold mb-2">100% Natural</h3>
                <p class="text-bio-green-100">Plant-based ingredients for your health and wellness</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Products
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Our most popular plant-based solutions for joint relief, muscle recovery, and overall wellness
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="product in featuredProducts" 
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
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ product.name }}</h3>
            <p class="text-gray-600 mb-4">{{ product.description }}</p>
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

        <div class="text-center mt-12">
          <router-link to="/products" class="btn-secondary text-lg px-8 py-3">
            View All Products
          </router-link>
        </div>
      </div>
    </section>

    <!-- Benefits Section -->
    <section class="py-20 bg-gradient-to-r from-bio-brown-50 to-bio-orange-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose GlobalHealth Bio Tech?
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing natural, effective solutions for your wellness needs
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="w-16 h-16 bg-bio-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg class="w-8 h-8 text-bio-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">100% Natural</h3>
            <p class="text-gray-600">All our products are made with plant-based ingredients and natural extracts</p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-bio-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg class="w-8 h-8 text-bio-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Clinically Tested</h3>
            <p class="text-gray-600">Our formulations are tested for safety and effectiveness</p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-bio-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg class="w-8 h-8 text-bio-orange-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Eco-Friendly</h3>
            <p class="text-gray-600">Sustainable packaging and environmentally conscious practices</p>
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

    <!-- Coming Soon Section -->
    <section v-if="comingSoonProducts.length > 0" class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Coming Soon
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Exciting new products are on the way to enhance your wellness journey
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div 
            v-for="product in comingSoonProducts" 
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
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ product.name }}</h3>
            <p class="text-gray-600 mb-4">{{ product.description }}</p>
            <div class="flex items-center justify-between">
              <span class="text-2xl font-bold text-bio-orange-600">${{ product.price }}</span>
              <button class="bg-gray-300 text-gray-500 px-4 py-2 rounded-lg cursor-not-allowed">
                Coming Soon
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-to-r from-bio-green-600 to-bio-green-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Start Your Wellness Journey?
        </h2>
        <p class="text-xl text-bio-green-100 mb-8 max-w-3xl mx-auto">
          Join thousands of satisfied customers who trust GlobalHealth Bio Tech for their natural wellness needs
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link to="/products" class="bg-white text-bio-green-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg text-lg transition-colors">
            Shop Now
          </router-link>
          <router-link to="/contact" class="border-2 border-white text-white hover:bg-white hover:text-bio-green-600 font-medium py-3 px-8 rounded-lg text-lg transition-colors">
            Get in Touch
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useProductsStore } from '@/stores/products'

const productsStore = useProductsStore()
const { featuredProducts, comingSoonProducts } = productsStore
</script>
