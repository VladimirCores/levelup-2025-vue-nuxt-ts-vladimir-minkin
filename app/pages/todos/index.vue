<script setup lang="ts">
const counter = useCounter();
const postIndex = ref<number>(1);
const { data, status, error } = await useFetch(`https://jsonplaceholder.typicode.com/posts/${postIndex.value}`, {
  watch: [postIndex],
  key: 'post',
});
const isLoading = computed(() => status.value === 'pending');
const isSuccess = computed(() => status.value === 'success');
</script>
<template>
  <UCard>
    <template #header>
      <UInput v-model="postIndex" type="number" :disabled="isLoading" />
      <ULink v-if="isSuccess" :to="`/todos/${postIndex}`">
        Open {{ postIndex }}
      </ULink>
    </template>

    <div v-if="status === 'error'">
      {{ error }}
    </div>
    <div v-else-if="isSuccess">
      {{ data }}
    </div>
    <template #footer>
      Todo Page {{ counter }}
    </template>
  </UCard>
</template>
