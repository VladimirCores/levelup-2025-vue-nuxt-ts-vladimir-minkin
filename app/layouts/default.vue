<script setup lang="ts">
</script>
<template>
  <div class="flex flex-col space-y-2">
    <UHeader class="flex flex-row space-x-2">
      <template #title>
        <ULink v-if="$route.path !== '/'" @click="$router.back()">
          Back
        </ULink>
        <div class="flex flex-row space-x-2">
          <template
            v-for="(btn, index) in [
              { to: '/about', title: 'About' },
              { to: '/todos', title: 'Todos' },
            ]"
            :key="index"
          >
            <ULink
              v-if="!$route.path.includes(btn.to)"
              size="xs"
              :to="btn.to"
            >
              {{btn.title}}
            </ULink>
          </template>
        </div>
      </template>
    </UHeader>
    <slot />
  </div>
</template>
