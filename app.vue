<template>
  <div>
    <div v-if="status === 'authenticated'">
      Welcome, {{ session.user.name }}!
      <button @click="signOut()">Sign Out</button>
    </div>
    <div v-else>
      <NuxtLink to="/auth">
        <button>Sign In / Sign Up</button>
      </NuxtLink>
    </div>
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
import { useAuth } from '#auth';

const { signOut, session, status } = useAuth();
</script>

<style>
button {
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  margin: 10px;
}

button:hover {
  background-color: #0056b3;
}

.nuxt-link-active button {
  background-color: #0056b3;
}
</style>