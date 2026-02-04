<script setup lang="ts">
import type { Product } from '../Interfaces/product.interface'

defineProps<{
  products: Product[]
}>()

defineEmits(['edit', 'delete'])
</script>

<template>
  <ul class="grid">
    <li v-for="product in products" :key="product.id" class="card">
      <div class="image-wrapper" v-if="product.image">
        <img
          :src="`http://localhost:3000${product.image}`"
          alt="product image"
        />
      </div>

      <div class="content">
        <h3>{{ product.name }}</h3>
        <p>{{ product.description }}</p>
      </div>

      <div class="actions">
        <button class="edit" @click="$emit('edit', product)">Editar</button>
        <button class="delete" @click="$emit('delete', product.id)">Eliminar</button>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.25rem;
  padding: 0;
  list-style: none;
}

.card {
  display: flex;
  flex-direction: column;
  border: 1px solid #e5e7eb;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.image-wrapper {
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.content {
  padding: 1rem;
  flex-grow: 1;
}

.content h3 {
  margin: 0 0 0.25rem;
  font-size: 1.1rem;
  color: #111827;
}

.content p {
  margin: 0;
  font-size: 0.95rem;
  color: #6b7280;
  line-height: 1.4;
}

.actions {
  display: flex;
  gap: 0.5rem;
  padding: 0.75rem 1rem 1rem;
}

.actions button {
  flex: 1;
  padding: 0.4rem 0.6rem;
  font-size: 0.85rem;
  cursor: pointer;
  border: none;
}

.actions .edit {
  background: #eef2ff;
  color: #4338ca;
}


.actions .delete {
  background: #fee2e2;
  color: #b91c1c;
}

</style>
