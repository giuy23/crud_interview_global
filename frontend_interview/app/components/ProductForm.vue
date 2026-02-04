<script setup lang="ts">
import type { Product } from '../Interfaces/product.interface'

const props = defineProps<{
  product?: Product | null
}>()

const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  name: '',
  description: '',
  image: null as File | null,
})

const resetForm = () => {
  form.name = ''
  form.description = ''
  form.image = null
}

watch(
  () => props.product,
  (p) => {
    if (p) {
      form.name = p.name
      form.description = p.description
      form.image = null
    } else {
      resetForm()
    }
  },
  { immediate: true }
)

const onFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  if (target.files?.length) form.image = target.files[0] as any
}

const submit = () => {
  const data = new FormData()
  data.append('name', form.name)
  data.append('description', form.description)
  if (form.image) data.append('image', form.image)

  emit('submit', data)
  resetForm()
}
</script>

<template>
  <form class="form" @submit.prevent="submit">
    <h2 class="title">
      {{ product ? 'Editar producto' : 'Nuevo producto' }}
    </h2>

    <div class="field">
      <label>Nombre</label>
      <input v-model="form.name" placeholder="Nombre del producto" required />
    </div>

    <div class="field">
      <label>Descripción</label>
      <textarea
        v-model="form.description"
        placeholder="Descripción del producto"
        rows="3"
        required
      />
    </div>

    <div class="field">
      <label>Imagen</label>
      <input type="file" @change="onFileChange" />
    </div>

    <div class="actions">
      <button class="primary" type="submit">
        {{ product ? 'Actualizar' : 'Crear' }}
      </button>

      <button
        v-if="product"
        class="secondary"
        type="button"
        @click="$emit('cancel')"
      >
        Cancelar
      </button>
    </div>
  </form>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.title {
  margin: 0 0 0.5rem;
  font-size: 1.2rem;
  color: #111827;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.field label {
  font-size: 0.8rem;
  color: #6b7280;
}

.field input,
.field textarea {
  border: 1px solid #e5e7eb;
  padding: 0.55rem 0.7rem;
  font-size: 0.9rem;
  outline: none;
}

.actions {
  display: flex;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.primary {
  flex: 1;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 12px;
  padding: 0.6rem;
  cursor: pointer;
}

.secondary {
  background: transparent;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 0.6rem 0.9rem;
  cursor: pointer;
}
</style>
