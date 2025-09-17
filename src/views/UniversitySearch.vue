<template>
  <div>
    <h1>Search Post by ID</h1>
    <form @submit.prevent="fetchPost">
      <input v-model="postId" type="number" placeholder="Enter Post ID" required />
      <button type="submit">Search</button>
    </form>

    <div v-if="loading">Loading...</div>
    <div v-if="error" class="error">{{ error }}</div>

    <div v-if="post">
      <h2>{{ post.title }}</h2>
      <p>{{ post.body }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const postId = ref('')
const post = ref(null)
const loading = ref(false)
const error = ref('')

const fetchPost = async () => {
  if (!postId.value) return

  loading.value = true
  error.value = ''
  post.value = null

  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId.value}`)

    if (!res.ok) {
      throw new Error('Post not found')
    }

    const data = await res.json()
    post.value = data
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.error {
  color: red;
}
</style>