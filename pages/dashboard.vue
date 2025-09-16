<template>
  <div>
    <h1>Dashboard</h1>
    <p>Welcome to your dashboard! Here you can find your modules and get started.</p>

    <h2>Your Modules</h2>
    <ul>
      <li>Module 1: Getting Started with Nuxt</li>
      <li>Module 2: Authentication with NuxtAuth</li>
      <li>Module 3: Database Integration with Drizzle ORM</li>
    </ul>

    <h2>Get Started</h2>
    <p>To get started, explore the modules above or check out the following resources:</p>
    <ul>
      <li><a href="https://nuxt.com/docs" target="_blank">Nuxt.js Documentation</a></li>
      <li><a href="https://auth.nuxtjs.org/" target="_blank">NuxtAuth Documentation</a></li>
      <li><a href="https://orm.drizzle.team/docs/overview" target="_blank">Drizzle ORM Documentation</a></li>
    </ul>
  </div>
</template>

<script setup lang="ts">
// You can add dashboard-specific logic here
</script>

<style scoped>
h1 {
  color: #333;
}
h2 {
  color: #555;
  margin-top: 20px;
}
ul {
  list-style-type: disc;
  margin-left: 20px;
}
a {
  color: #007bff;
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}
</style>