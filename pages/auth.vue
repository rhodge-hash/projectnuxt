<template>
  <div>
    <h1>Authentication</h1>
    <button @click="openAuthModal">Sign In / Sign Up</button>
    <AuthModal v-if="isAuthModalOpen" @close="closeAuthModal" />
    <div v-if="session?.user">
      <p>Welcome, {{ session.user.email || session.user.name }}!</p>
      <button @click="signOutUser">Sign Out</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useSession, signOut } from '#auth';

const isAuthModalOpen = ref(false);
const { data: session } = useSession();
const router = useRouter();

const openAuthModal = () => {
  isAuthModalOpen.value = true;
};

const closeAuthModal = () => {
  isAuthModalOpen.value = false;
  if (session.value) {
    router.push('/dashboard');
  }
};

const signOutUser = async () => {
  await signOut();
};
</script>