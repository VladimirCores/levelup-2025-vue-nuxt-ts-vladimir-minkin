<script setup lang="ts">
import DataStateProcessing from '~components/DataStateProcessing.vue';

const props = withDefaults(defineProps<{
  isEditing?: boolean;
  isDisabled?: boolean;
  isSending?: boolean;
  disabled?: boolean;
}>(), {
  isEditing: false,
  isDisabled: false,
  isSending: false,
  disabled: false,
});

const emits = defineEmits<{
  add: [],
  confirm: [],
}>();

const model = defineModel<string>();

const onTextInputEnter = () => {
  console.log('> InputWithEditing -> onTextInputEnter:');
  if (model.value === '') return;
  emits('add');
};

const onButtonClick = () => {
  console.log('> InputWithEditing -> onButtonClick:');
  if (props.isEditing)
    emits('confirm');
  else emits('add');
};
</script>
<template>
  <div class="flex flex-row gap-2 items-center w-full">
    <input
      ref='input-text'
      :disabled="disabled || isSending"
      @keyup.enter.stop="onTextInputEnter"
      type="text"
      class="input"
      v-model="model"
      placeholder="Enter todo"
      data-testid="todo-input"
    />
    <button
      :disabled="disabled || isDisabled || isSending"
      @click.stop="onButtonClick"
      class="btn"
    >
      {{ isEditing ? 'Confirm' : 'Add' }}
    </button>
    <DataStateProcessing v-if="isSending" :size="18"/>
  </div>
</template>
