<script setup lang="ts">
import { ref } from 'vue';

const counter = ref<{
  current: number;
  previous: number;
}>({
  current: 0,
  previous: 0,
});

const onIncrement = () => {
  counter.value.previous = counter.value.current;
  counter.value.current++;
};
</script>

<template>
  <div class="about">
    <h1>This is an about page</h1>
    <p>Counter: {{ counter.current }}</p>
    <p>Previous: {{ counter.previous }}</p>
    <button @click="onIncrement">Increment</button>
  </div>
</template>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
