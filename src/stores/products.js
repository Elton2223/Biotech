import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProductsStore = defineStore('products', () => {
  const products = ref([
    {
      id: 1,
      name: 'Joint Relief Ointment',
      description: 'Plant-based ointment for joint and muscle relief. Made with natural ingredients including arnica, menthol, and eucalyptus.',
      price: 24.99,
      category: 'Ointments',
      image: '/api/placeholder/300/300',
      ingredients: ['Arnica Montana', 'Menthol', 'Eucalyptus Oil', 'Aloe Vera', 'Coconut Oil'],
      benefits: ['Reduces inflammation', 'Soothes muscle pain', 'Improves circulation', 'Natural pain relief'],
      inStock: true,
      featured: true
    },
    {
      id: 2,
      name: 'Muscle Recovery Gel',
      description: 'Fast-absorbing gel for muscle recovery and pain relief. Perfect for athletes and active individuals.',
      price: 19.99,
      category: 'Gels',
      image: '/api/placeholder/300/300',
      ingredients: ['Camphor', 'Menthol', 'Witch Hazel', 'Vitamin E', 'Jojoba Oil'],
      benefits: ['Quick absorption', 'Cooling sensation', 'Reduces swelling', 'Promotes healing'],
      inStock: true,
      featured: true
    },
    {
      id: 3,
      name: 'Herbal Body Lotion',
      description: 'Moisturizing body lotion with herbal extracts. Coming soon to our product line.',
      price: 16.99,
      category: 'Body Care',
      image: '/api/placeholder/300/300',
      ingredients: ['Shea Butter', 'Aloe Vera', 'Chamomile', 'Lavender Oil', 'Vitamin E'],
      benefits: ['Deep hydration', 'Soothing fragrance', 'Natural ingredients', 'Non-greasy formula'],
      inStock: false,
      featured: false,
      comingSoon: true
    },
    {
      id: 4,
      name: 'Botanical Shower Gel',
      description: 'Gentle shower gel with botanical extracts. Coming soon to our product line.',
      price: 14.99,
      category: 'Body Care',
      image: '/api/placeholder/300/300',
      ingredients: ['Tea Tree Oil', 'Eucalyptus', 'Aloe Vera', 'Coconut Surfactants', 'Natural Glycerin'],
      benefits: ['Gentle cleansing', 'Antibacterial properties', 'Refreshing scent', 'Eco-friendly formula'],
      inStock: false,
      featured: false,
      comingSoon: true
    }
  ])

  const featuredProducts = computed(() => 
    products.value.filter(product => product.featured)
  )

  const availableProducts = computed(() => 
    products.value.filter(product => product.inStock)
  )

  const comingSoonProducts = computed(() => 
    products.value.filter(product => product.comingSoon)
  )

  const getProductById = (id) => {
    return products.value.find(product => product.id === parseInt(id))
  }

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Math.max(...products.value.map(p => p.id)) + 1
    }
    products.value.push(newProduct)
    return newProduct
  }

  const updateProduct = (id, updates) => {
    const index = products.value.findIndex(p => p.id === id)
    if (index !== -1) {
      products.value[index] = { ...products.value[index], ...updates }
      return products.value[index]
    }
    return null
  }

  const deleteProduct = (id) => {
    const index = products.value.findIndex(p => p.id === id)
    if (index !== -1) {
      products.value.splice(index, 1)
      return true
    }
    return false
  }

  return {
    products,
    featuredProducts,
    availableProducts,
    comingSoonProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct
  }
})
