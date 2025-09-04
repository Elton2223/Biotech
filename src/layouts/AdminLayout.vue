<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Admin Navigation -->
    <nav class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex items-center">
            <router-link to="/admin" class="flex items-center space-x-2">
              <div class="w-8 h-8 bg-gradient-to-br from-bio-green-500 to-bio-green-700 rounded-lg flex items-center justify-center">
                <span class="text-white font-bold text-sm">G</span>
              </div>
              <span class="text-lg font-bold text-gray-900">Admin Panel</span>
            </router-link>
          </div>

          <!-- Admin Navigation -->
          <div class="flex items-center space-x-6">
            <router-link 
              to="/admin" 
              class="text-gray-700 hover:text-bio-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :class="{ 'text-bio-green-600 bg-bio-green-50': $route.name === 'AdminDashboard' }"
            >
              Dashboard
            </router-link>
            <router-link 
              to="/admin/products" 
              class="text-gray-700 hover:text-bio-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :class="{ 'text-bio-green-600 bg-bio-green-50': $route.name === 'AdminProducts' }"
            >
              Products
            </router-link>
            <router-link 
              to="/admin/orders" 
              class="text-gray-700 hover:text-bio-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :class="{ 'text-bio-green-600 bg-bio-green-50': $route.name === 'AdminOrders' }"
            >
              Orders
            </router-link>
          </div>

          <!-- User Menu -->
          <div class="flex items-center space-x-4">
            <span class="text-sm text-gray-600">Welcome, {{ authStore.user?.name }}</span>
            <button 
              @click="logout"
              class="bg-bio-orange-500 hover:bg-bio-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Logout
            </button>
            <router-link 
              to="/" 
              class="text-gray-600 hover:text-bio-green-600 text-sm font-medium transition-colors"
            >
              View Site
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const logout = () => {
  authStore.logout()
  router.push('/admin/login')
}
</script>
