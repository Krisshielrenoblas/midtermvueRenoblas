<template>
  <div class="container mt-4">
    <h2>Student Registration</h2>
    <form @submit.prevent="handleSubmit" class="mt-3">

      <!-- Name -->
      <div class="mb-3">
        <label class="form-label">Full Name</label>
        <input type="text" class="form-control" v-model="form.name" />
        <div class="text-danger" v-if="errors.name">{{ errors.name }}</div>
      </div>

      <!-- Email -->
      <div class="mb-3">
        <label class="form-label">Email</label>
        <input type="email" class="form-control" v-model="form.email" />
        <div class="text-danger" v-if="errors.email">{{ errors.email }}</div>
      </div>

      <!-- Course -->
      <div class="mb-3">
        <label class="form-label">Course</label>
        <select class="form-select" v-model="form.course">
          <option value="">Select Course</option>
          <option>Computer Science</option>
          <option>Information Technology</option>
          <option>Business Administration</option>
        </select>
        <div class="text-danger" v-if="errors.course">{{ errors.course }}</div>
      </div>

      <!-- Submit -->
      <button type="submit" class="btn btn-primary">Register</button>
    </form>
  </div>
</template>

<script setup>
import { reactive } from "vue";

const form = reactive({
  name: "",
  email: "",
  course: ""
});

const errors = reactive({});

function validateForm() {
  errors.name = form.name.length < 3 ? "Name must be at least 3 characters." : "";
  errors.email = !form.email.includes("@") ? "Enter a valid email." : "";
  errors.course = form.course === "" ? "Please select a course." : "";

  return !errors.name && !errors.email && !errors.course;
}

function handleSubmit() {
  if (validateForm()) {
    alert("Student Registered Successfully!");
    console.log("Registered Student:", form);
  }
}
</script>