<script setup lang="ts">
const useMobileLayout = ref<boolean>(false);
const isApplicationReady = ref<boolean>(false);
delay(1000).then(() => {
  isApplicationReady.value = true;
});
</script>

<template>
  <UContainer>
    <NuxtLoadingIndicator />
    <GeneralLayoutSwitcher v-model="useMobileLayout" />
    <NuxtLayout :name="useMobileLayout ? 'mobile' : 'default'">
      <NuxtPage />
    </NuxtLayout>
  </UContainer>
</template>

<style>
:root {
  font-family: 'Noto Sans';
}
</style>
