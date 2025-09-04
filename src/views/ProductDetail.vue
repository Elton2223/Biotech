<template>
  <div v-if="product">
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-bio-green-50 to-bio-blue-50 py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div class="mb-4">
              <span class="inline-block bg-bio-green-100 text-bio-green-800 text-sm font-medium px-3 py-1 rounded-full">
                {{ product.category }}
              </span>
              <span v-if="product.comingSoon" class="ml-2 inline-block bg-bio-orange-100 text-bio-orange-800 text-sm font-medium px-3 py-1 rounded-full">
                Coming Soon
              </span>
            </div>
            <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {{ product.name }}
            </h1>
            <p class="text-xl text-gray-600 mb-8 leading-relaxed">
              {{ product.description }}
            </p>
            <div class="flex items-center mb-8">
              <span class="text-4xl font-bold text-bio-green-600">${{ product.price }}</span>
              <span v-if="!product.comingSoon" class="ml-4 text-green-600 font-medium">✓ In Stock</span>
              <span v-else class="ml-4 text-bio-orange-600 font-medium">⏳ Coming Soon</span>
            </div>
            <div class="flex flex-col sm:flex-row gap-4">
              <button 
                v-if="!product.comingSoon"
                class="btn-primary text-lg px-8 py-3"
                @click="addToCart"
              >
                Add to Cart
              </button>
              <button 
                v-else
                class="bg-gray-300 text-gray-500 px-8 py-3 rounded-lg text-lg font-medium cursor-not-allowed"
              >
                Coming Soon
              </button>
              <router-link to="/products" class="btn-outline text-lg px-8 py-3">
                Back to Products
              </router-link>
            </div>
          </div>
          <div class="relative">
            <div class="aspect-square bg-gradient-to-br from-bio-green-100 to-bio-green-200 rounded-2xl flex items-center justify-center">
              <div class="text-center">
                <div class="w-32 h-32 bg-bio-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg class="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                  </svg>
                </div>
                <p class="text-lg text-bio-green-700 font-medium">Plant-Based Formula</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Product Details -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Benefits -->
          <div class="card">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Key Benefits</h2>
            <ul class="space-y-4">
              <li v-for="benefit in product.benefits" :key="benefit" class="flex items-start">
                <svg class="w-6 h-6 text-bio-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                <span class="text-gray-700">{{ benefit }}</span>
              </li>
            </ul>
          </div>

          <!-- Ingredients -->
          <div class="card">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Natural Ingredients</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div v-for="ingredient in product.ingredients" :key="ingredient" class="flex items-center">
                <svg class="w-5 h-5 text-bio-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                </svg>
                <span class="text-gray-700 text-sm">{{ ingredient }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How to Use -->
    <section class="py-20 bg-gradient-to-r from-bio-brown-50 to-bio-orange-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How to Use
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Follow these simple steps for optimal results
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="w-16 h-16 bg-bio-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span class="text-2xl font-bold text-bio-green-600">1</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Clean & Dry</h3>
            <p class="text-gray-600">Wash and thoroughly dry the affected area before application</p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-bio-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span class="text-2xl font-bold text-bio-blue-600">2</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Apply Gently</h3>
            <p class="text-gray-600">Apply a thin layer and massage gently until absorbed</p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-bio-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span class="text-2xl font-bold text-bio-orange-600">3</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Repeat as Needed</h3>
            <p class="text-gray-600">Use 2-3 times daily or as directed by your healthcare provider</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Safety Information -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div class="card">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Safety Information</h2>
            <ul class="space-y-3 text-gray-700">
              <li class="flex items-start">
                <svg class="w-5 h-5 text-bio-orange-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                </svg>
                For external use only
              </li>
              <li class="flex items-start">
                <svg class="w-5 h-5 text-bio-orange-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                </svg>
                Avoid contact with eyes and mucous membranes
              </li>
              <li class="flex items-start">
                <svg class="w-5 h-5 text-bio-orange-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                </svg>
                Discontinue use if irritation occurs
              </li>
              <li class="flex items-start">
                <svg class="w-5 h-5 text-bio-orange-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                </svg>
                Keep out of reach of children
              </li>
              <li class="flex items-start">
                <svg class="w-5 h-5 text-bio-orange-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                </svg>
                Consult your healthcare provider if pregnant or nursing
              </li>
            </ul>
          </div>

          <div class="card">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Quality Assurance</h2>
            <div class="space-y-4">
              <div class="flex items-center">
                <svg class="w-6 h-6 text-bio-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                <span class="text-gray-700">Manufactured in FDA-approved facilities</span>
              </div>
              <div class="flex items-center">
                <svg class="w-6 h-6 text-bio-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                <span class="text-gray-700">Third-party tested for purity and potency</span>
              </div>
              <div class="flex items-center">
                <svg class="w-6 h-6 text-bio-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                <span class="text-gray-700">No artificial preservatives or synthetic fragrances</span>
              </div>
              <div class="flex items-center">
                <svg class="w-6 h-6 text-bio-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                <span class="text-gray-700">Cruelty-free and vegan-friendly</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Products -->
    <section class="py-20 bg-gradient-to-r from-bio-green-600 to-bio-green-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
            You Might Also Like
          </h2>
          <p class="text-xl text-bio-green-100 max-w-3xl mx-auto">
            Discover more plant-based wellness solutions
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="relatedProduct in relatedProducts" 
            :key="relatedProduct.id"
            class="bg-white rounded-xl p-6 hover:shadow-xl transition-shadow duration-300"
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
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ relatedProduct.name }}</h3>
            <p class="text-gray-600 mb-4">{{ relatedProduct.description }}</p>
            <div class="flex items-center justify-between">
              <span class="text-2xl font-bold text-bio-green-600">${{ relatedProduct.price }}</span>
              <router-link 
                :to="`/products/${relatedProduct.id}`" 
                class="bg-bio-green-600 hover:bg-bio-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                View Details
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
  
  <!-- Product Not Found -->
  <div v-else class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="text-center">
      <div class="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
        <svg class="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
        </svg>
      </div>
      <h1 class="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h1>
      <p class="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
      <router-link to="/products" class="btn-primary">
        Browse All Products
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '@/stores/products'

const route = useRoute()
const productsStore = useProductsStore()

const product = computed(() => {
  return productsStore.getProductById(route.params.id)
})

const relatedProducts = computed(() => {
  if (!product.value) return []
  return productsStore.availableProducts
    .filter(p => p.id !== product.value.id && p.category === product.value.category)
    .slice(0, 3)
})

const addToCart = () => {
  // This would integrate with a cart system
  alert(`${product.value.name} added to cart!`)
}
</script>
