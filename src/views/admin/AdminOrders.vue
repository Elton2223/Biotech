<template>
  <div>
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Order Management</h1>
      <p class="text-gray-600 mt-2">Track and manage customer orders</p>
    </div>

    <!-- Order Stats -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="card">
        <div class="flex items-center">
          <div class="w-12 h-12 bg-bio-green-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-bio-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Total Orders</p>
            <p class="text-2xl font-bold text-gray-900">{{ orders.length }}</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center">
          <div class="w-12 h-12 bg-bio-blue-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-bio-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Pending Orders</p>
            <p class="text-2xl font-bold text-gray-900">{{ pendingOrders.length }}</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center">
          <div class="w-12 h-12 bg-bio-orange-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-bio-orange-600" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Completed Orders</p>
            <p class="text-2xl font-bold text-gray-900">{{ completedOrders.length }}</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center">
          <div class="w-12 h-12 bg-bio-brown-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-bio-brown-600" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Total Revenue</p>
            <p class="text-2xl font-bold text-gray-900">${{ totalRevenue.toLocaleString() }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="card mb-6">
      <div class="flex flex-wrap items-center gap-4">
        <div class="flex-1 min-w-64">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search orders..."
            class="input-field"
          />
        </div>
        <select v-model="selectedStatus" class="input-field w-48">
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <input
          v-model="dateRange"
          type="date"
          class="input-field w-48"
        />
      </div>
    </div>

    <!-- Orders Table -->
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Products</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="order in filteredOrders" :key="order.id">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">#{{ order.id }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div>
                  <div class="text-sm font-medium text-gray-900">{{ order.customer.name }}</div>
                  <div class="text-sm text-gray-500">{{ order.customer.email }}</div>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm text-gray-900">
                  <div v-for="item in order.items" :key="item.id" class="flex items-center justify-between">
                    <span>{{ item.name }}</span>
                    <span class="text-gray-500">x{{ item.quantity }}</span>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                ${{ order.total.toFixed(2) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <select 
                  :value="order.status" 
                  @change="updateOrderStatus(order.id, $event.target.value)"
                  class="text-sm border-0 bg-transparent focus:ring-2 focus:ring-bio-green-500 rounded"
                  :class="getStatusClass(order.status)"
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(order.date) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button @click="viewOrder(order)" class="text-bio-green-600 hover:text-bio-green-900 mr-3">
                  View
                </button>
                <button @click="deleteOrder(order)" class="text-red-600 hover:text-red-900">
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div v-if="filteredOrders.length === 0" class="text-center py-12">
        <div class="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
          <svg class="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
        <p class="text-gray-600">No orders match your current filters.</p>
      </div>
    </div>

    <!-- Order Detail Modal -->
    <div v-if="selectedOrder" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-bold text-gray-900">Order #{{ selectedOrder.id }}</h3>
            <button @click="selectedOrder = null" class="text-gray-400 hover:text-gray-600">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="space-y-6">
            <!-- Customer Info -->
            <div>
              <h4 class="text-md font-semibold text-gray-900 mb-2">Customer Information</h4>
              <div class="bg-gray-50 p-4 rounded-lg">
                <p><strong>Name:</strong> {{ selectedOrder.customer.name }}</p>
                <p><strong>Email:</strong> {{ selectedOrder.customer.email }}</p>
                <p><strong>Phone:</strong> {{ selectedOrder.customer.phone }}</p>
                <p><strong>Address:</strong> {{ selectedOrder.customer.address }}</p>
              </div>
            </div>

            <!-- Order Items -->
            <div>
              <h4 class="text-md font-semibold text-gray-900 mb-2">Order Items</h4>
              <div class="space-y-2">
                <div v-for="item in selectedOrder.items" :key="item.id" class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p class="font-medium">{{ item.name }}</p>
                    <p class="text-sm text-gray-600">${{ item.price }} each</p>
                  </div>
                  <div class="text-right">
                    <p class="font-medium">x{{ item.quantity }}</p>
                    <p class="text-sm text-gray-600">${{ (item.price * item.quantity).toFixed(2) }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Order Summary -->
            <div class="border-t pt-4">
              <div class="flex justify-between items-center text-lg font-semibold">
                <span>Total:</span>
                <span>${{ selectedOrder.total.toFixed(2) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Mock order data
const orders = ref([
  {
    id: '12345',
    customer: {
      name: 'John Smith',
      email: 'john@example.com',
      phone: '(555) 123-4567',
      address: '123 Main St, City, State 12345'
    },
    items: [
      { id: 1, name: 'Joint Relief Ointment', price: 24.99, quantity: 2 },
      { id: 2, name: 'Muscle Recovery Gel', price: 19.99, quantity: 1 }
    ],
    total: 69.97,
    status: 'pending',
    date: new Date('2024-01-15')
  },
  {
    id: '12346',
    customer: {
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      phone: '(555) 987-6543',
      address: '456 Oak Ave, City, State 12345'
    },
    items: [
      { id: 1, name: 'Joint Relief Ointment', price: 24.99, quantity: 1 }
    ],
    total: 24.99,
    status: 'processing',
    date: new Date('2024-01-14')
  },
  {
    id: '12347',
    customer: {
      name: 'Mike Davis',
      email: 'mike@example.com',
      phone: '(555) 456-7890',
      address: '789 Pine Rd, City, State 12345'
    },
    items: [
      { id: 2, name: 'Muscle Recovery Gel', price: 19.99, quantity: 3 }
    ],
    total: 59.97,
    status: 'delivered',
    date: new Date('2024-01-13')
  }
])

const searchQuery = ref('')
const selectedStatus = ref('')
const dateRange = ref('')
const selectedOrder = ref(null)

const pendingOrders = computed(() => orders.value.filter(o => o.status === 'pending'))
const completedOrders = computed(() => orders.value.filter(o => o.status === 'delivered'))
const totalRevenue = computed(() => orders.value.reduce((sum, order) => sum + order.total, 0))

const filteredOrders = computed(() => {
  let filtered = orders.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(o => 
      o.id.includes(query) ||
      o.customer.name.toLowerCase().includes(query) ||
      o.customer.email.toLowerCase().includes(query)
    )
  }

  if (selectedStatus.value) {
    filtered = filtered.filter(o => o.status === selectedStatus.value)
  }

  if (dateRange.value) {
    const selectedDate = new Date(dateRange.value)
    filtered = filtered.filter(o => {
      const orderDate = new Date(o.date)
      return orderDate.toDateString() === selectedDate.toDateString()
    })
  }

  return filtered
})

const getStatusClass = (status) => {
  const classes = {
    pending: 'text-bio-orange-600 bg-bio-orange-100',
    processing: 'text-bio-blue-600 bg-bio-blue-100',
    shipped: 'text-bio-green-600 bg-bio-green-100',
    delivered: 'text-bio-green-700 bg-bio-green-200',
    cancelled: 'text-red-600 bg-red-100'
  }
  return classes[status] || 'text-gray-600 bg-gray-100'
}

const updateOrderStatus = (orderId, newStatus) => {
  const order = orders.value.find(o => o.id === orderId)
  if (order) {
    order.status = newStatus
  }
}

const viewOrder = (order) => {
  selectedOrder.value = order
}

const deleteOrder = (order) => {
  if (confirm(`Are you sure you want to delete order #${order.id}?`)) {
    const index = orders.value.findIndex(o => o.id === order.id)
    if (index > -1) {
      orders.value.splice(index, 1)
    }
  }
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>
