<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useTodos } from '@/mvc/controller/composables/useTodos';
import { useRoute } from 'vue-router';
import TodoItem from '~components/TodoItem.vue';
import type { TodoVO } from '@/mvc/model';

const route = useRoute();
const todos = useTodos();

const todoId = route.params.id as string;
const todoIndex = todos.methods.getTodoIndexById(todoId);

const hasTodo = computed(() => todos.hasSelected.value);
const todo = computed<TodoVO | undefined>(() => todos.selected.value);

onMounted(() => {
  if (todoIndex > -1) {
    todos.methods.select(todoIndex);
  }
});
</script>
<template>
  <TodoItem
    v-if="hasTodo"
    :item="todo as TodoVO"
    :index="todoIndex"
    is-read-only
  />
</template>
