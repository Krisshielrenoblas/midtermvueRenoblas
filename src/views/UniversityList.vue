<template>
  <div class="container mt-4">
    <h2>Available Universities</h2>
    <button class="btn btn-success mb-3" @click="fetchUniversities">Load Universities</button>

    <ul class="list-group">
      <li v-for="(uni, index) in universities" :key="index" class="list-group-item">
        {{ uni.name }} - {{ uni.country }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from "vue";

const universities = ref([]);

async function fetchUniversities() {
  try {
    const res = await fetch("http://universities.hipolabs.com/search?country=Philippines");
    universities.value = await res.json();
  } catch (error) {
    console.error("Error fetching universities:", error);
  }
}
</script>