<script setup lang="ts">
import type { Product } from '../Interfaces/product.interface'
import { useProducts } from '../composables/useProducts'

const {
  products,
  loading,
  error,
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = useProducts()

const selectedProduct = ref<Product | null>(null)

await fetchProducts()

const onSubmit = async (data: FormData) => {
  if (selectedProduct.value) {
    await updateProduct(selectedProduct.value.id, data)
  } else {
    await createProduct(data)
  }
  selectedProduct.value = null
}

const onDelete = async (id: number) => {
  const ok = confirm('¿Seguro que deseas eliminar este producto?')
  if (!ok) return

  await deleteProduct(id)
}
</script>

<template>
  <div class="page">
    <h1 class="title">Prueba técnica CRUD</h1>

    <section class="card">
      <ProductForm
        :product="selectedProduct"
        @submit="onSubmit"
        @cancel="selectedProduct = null"
      />
    </section>

    <section class="card">
      <p v-if="loading" class="state">Cargando...</p>
      <p v-if="error" class="state error">Error cargando productos</p>

      <ProductList
        v-if="products"
        :products="products"
        @edit="selectedProduct = $event"
        @delete="onDelete"
      />
    </section>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  padding: 2rem;
  background: #f5f7fa;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  color: #1f2937;
}

.title {
  max-width: 1100px;
  margin: 0 auto 1.5rem;
  font-size: 2rem;
  text-align: center;
}

.card {
  max-width: 1100px;
  margin: 0 auto 1.5rem;
  background: #ffffff;
  border-radius: 16px;
  padding: 1.5rem;
  border: 1px solid #e5e7eb;
}

.state {
  text-align: center;
  color: #6b7280;
}

.state.error {
  color: #dc2626;
}
</style>
