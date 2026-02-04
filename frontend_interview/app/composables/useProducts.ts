import type { Product } from '../Interfaces/product.interface'

// PONER EN .ENV EN ENTORNO REAL
const API = 'http://localhost:3000/products'

export const useProducts = () => {
  const products = ref<Product[]>([])
  const loading = ref(false)
  const error = ref(false)

  const fetchProducts = async () => {
    loading.value = true
    try {
      products.value = await $fetch<Product[]>(API)
    } catch (e) {
      error.value = true
    } finally {
      loading.value = false
    }
  }

  const createProduct = async (data: FormData) => {
    await $fetch(API, { method: 'POST', body: data })
    await fetchProducts()
  }

  const updateProduct = async (id: number, data: FormData) => {
    await $fetch(`${API}/${id}`, { method: 'PUT', body: data })
    await fetchProducts()
  }

  const deleteProduct = async (id: number) => {
    await $fetch(`${API}/${id}`, { method: 'DELETE' })
    await fetchProducts()
  }

  return {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
  }
}
