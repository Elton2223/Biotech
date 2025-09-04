<template>
  <div>
    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Product Management</h1>
        <p class="text-gray-600 mt-2">Manage your product catalog and inventory</p>
      </div>
      <button @click="openAddModal" class="btn-primary">
        <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
        </svg>
        Add Product
      </button>
    </div>

    <!-- Filters -->
    <div class="card mb-6">
      <div class="flex flex-wrap items-center gap-4">
        <div class="flex-1 min-w-64">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search products..."
            class="input-field"
          />
        </div>
        <select v-model="selectedCategory" class="input-field w-48">
          <option value="">All Categories</option>
          <option value="Ointments">Ointments</option>
          <option value="Gels">Gels</option>
          <option value="Body Care">Body Care</option>
        </select>
        <select v-model="selectedStatus" class="input-field w-48">
          <option value="">All Status</option>
          <option value="available">Available</option>
          <option value="coming-soon">Coming Soon</option>
          <option value="out-of-stock">Out of Stock</option>
        </select>
      </div>
    </div>

    <!-- Products Table -->
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Featured</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="product in filteredProducts" :key="product.id">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="w-12 h-12 bg-bio-green-100 rounded-lg flex items-center justify-center mr-4">
                    <svg class="w-6 h-6 text-bio-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div class="text-sm font-medium text-gray-900">{{ product.name }}</div>
                    <div class="text-sm text-gray-500">{{ product.description.substring(0, 60) }}...</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                  {{ product.category }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                ${{ product.price }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span v-if="product.comingSoon" class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-bio-orange-100 text-bio-orange-800">
                  Coming Soon
                </span>
                <span v-else-if="product.inStock" class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-bio-green-100 text-bio-green-800">
                  In Stock
                </span>
                <span v-else class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                  Out of Stock
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span v-if="product.featured" class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-bio-blue-100 text-bio-blue-800">
                  Featured
                </span>
                <span v-else class="text-gray-400">-</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button @click="editProduct(product)" class="text-bio-green-600 hover:text-bio-green-900 mr-3">
                  Edit
                </button>
                <button @click="deleteProduct(product)" class="text-red-600 hover:text-red-900">
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div v-if="filteredProducts.length === 0" class="text-center py-12">
        <div class="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
          <svg class="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">No products found</h3>
        <p class="text-gray-600 mb-4">Try adjusting your search or filter criteria.</p>
        <button @click="openAddModal" class="btn-primary">
          Add Your First Product
        </button>
      </div>
    </div>

    <!-- Add/Edit Product Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-bold text-gray-900">
              {{ isEditing ? 'Edit Product' : 'Add New Product' }}
            </h3>
            <button @click="closeModal" class="text-gray-400 hover:text-gray-600">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form @submit.prevent="saveProduct" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
                <input
                  v-model="form.name"
                  type="text"
                  required
                  class="input-field"
                  placeholder="Enter product name"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                <select v-model="form.category" required class="input-field">
                  <option value="">Select category</option>
                  <option value="Ointments">Ointments</option>
                  <option value="Gels">Gels</option>
                  <option value="Body Care">Body Care</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Description *</label>
              <textarea
                v-model="form.description"
                required
                rows="3"
                class="input-field"
                placeholder="Enter product description"
              ></textarea>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Price *</label>
                <input
                  v-model="form.price"
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  class="input-field"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select v-model="form.status" class="input-field">
                  <option value="available">Available</option>
                  <option value="coming-soon">Coming Soon</option>
                  <option value="out-of-stock">Out of Stock</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Ingredients (one per line)</label>
              <textarea
                v-model="ingredientsText"
                rows="4"
                class="input-field"
                placeholder="Enter ingredients, one per line"
              ></textarea>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Benefits (one per line)</label>
              <textarea
                v-model="benefitsText"
                rows="4"
                class="input-field"
                placeholder="Enter benefits, one per line"
              ></textarea>
            </div>

            <div class="flex items-center">
              <input
                v-model="form.featured"
                type="checkbox"
                class="h-4 w-4 text-bio-green-600 focus:ring-bio-green-500 border-gray-300 rounded"
              />
              <label class="ml-2 block text-sm text-gray-700">
                Featured product
              </label>
            </div>

            <div class="flex justify-end space-x-3 pt-4">
              <button type="button" @click="closeModal" class="btn-outline">
                Cancel
              </button>
              <button type="submit" class="btn-primary">
                {{ isEditing ? 'Update Product' : 'Add Product' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, watch } from 'vue'
import { useProductsStore } from '@/stores/products'

const productsStore = useProductsStore()

const searchQuery = ref('')
const selectedCategory = ref('')
const selectedStatus = ref('')
const showModal = ref(false)
const isEditing = ref(false)
const editingProduct = ref(null)

const form = reactive({
  name: '',
  description: '',
  price: '',
  category: '',
  status: 'available',
  featured: false
})

const ingredientsText = ref('')
const benefitsText = ref('')

const filteredProducts = computed(() => {
  let products = productsStore.products

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    products = products.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.description.toLowerCase().includes(query)
    )
  }

  if (selectedCategory.value) {
    products = products.filter(p => p.category === selectedCategory.value)
  }

  if (selectedStatus.value) {
    switch (selectedStatus.value) {
      case 'available':
        products = products.filter(p => p.inStock && !p.comingSoon)
        break
      case 'coming-soon':
        products = products.filter(p => p.comingSoon)
        break
      case 'out-of-stock':
        products = products.filter(p => !p.inStock && !p.comingSoon)
        break
    }
  }

  return products
})

const openAddModal = () => {
  isEditing.value = false
  editingProduct.value = null
  resetForm()
  showModal.value = true
}

const editProduct = (product) => {
  isEditing.value = true
  editingProduct.value = product
  form.name = product.name
  form.description = product.description
  form.price = product.price
  form.category = product.category
  form.featured = product.featured
  
  if (product.comingSoon) {
    form.status = 'coming-soon'
  } else if (product.inStock) {
    form.status = 'available'
  } else {
    form.status = 'out-of-stock'
  }
  
  ingredientsText.value = product.ingredients.join('\n')
  benefitsText.value = product.benefits.join('\n')
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  resetForm()
}

const resetForm = () => {
  form.name = ''
  form.description = ''
  form.price = ''
  form.category = ''
  form.status = 'available'
  form.featured = false
  ingredientsText.value = ''
  benefitsText.value = ''
}

const saveProduct = () => {
  const productData = {
    name: form.name,
    description: form.description,
    price: parseFloat(form.price),
    category: form.category,
    featured: form.featured,
    ingredients: ingredientsText.value.split('\n').filter(i => i.trim()),
    benefits: benefitsText.value.split('\n').filter(b => b.trim()),
    inStock: form.status === 'available',
    comingSoon: form.status === 'coming-soon'
  }

  if (isEditing.value) {
    productsStore.updateProduct(editingProduct.value.id, productData)
  } else {
    productsStore.addProduct(productData)
  }

  closeModal()
}

const deleteProduct = (product) => {
  if (confirm(`Are you sure you want to delete "${product.name}"?`)) {
    productsStore.deleteProduct(product.id)
  }
}
</script>
