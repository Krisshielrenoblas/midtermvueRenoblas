<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">Student Registration</a>
      <div>
        <router-link class="btn btn-outline-light me-2" to="/">Register</router-link>
        <router-link class="btn btn-outline-light me-2" to="/universities">Universities</router-link>
        <router-link class="btn btn-outline-light" to="/search">Search</router-link>
      </div>
    </div>
  </nav>

  <router-view />
</template>