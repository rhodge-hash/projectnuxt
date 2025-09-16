<template>
  <div class="auth-modal-overlay" @click.self="$emit('close')">
    <div class="auth-modal-content">
      <h2>Sign In or Sign Up</h2>
      <button @click="signInWithAndTrack('google')">Sign in with Google</button>
      <button @click="signInWithAndTrack('discord')">Sign in with Discord</button>
      <button @click="signInWithAndTrack('metamask')">Sign in with Metamask</button>
      <button @click="signInWithAndTrack('exodus')">Sign in with Exodus Wallet</button>
      <button @click="$emit('close')">Close</button>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['close']);

const signInWithAndTrack = async (provider: string) => {
  await fetch('/api/track-event', {
    method: 'POST',
    body: JSON.stringify({ eventName: 'auth_provider_selected', provider: provider }),
  });
  await signIn(provider);
  emit('close');
};
</script>

<style scoped>
.auth-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.auth-modal-content {
  background: white;
  padding: 20px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>