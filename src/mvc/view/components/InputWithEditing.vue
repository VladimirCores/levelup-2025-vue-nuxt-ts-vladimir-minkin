<script setup lang="ts">

const props = withDefaults(defineProps<{
  isEditing?: boolean;
  isDisabled?: boolean;
}>(), {
  isEditing: false,
  isDisabled: false,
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
  <div>
    <input
      ref='input-text'
      @keyup.enter.stop="onTextInputEnter"
      type="text"
      v-model="model"
      placeholder="Enter todo"
    />
    <button
      :disabled="isDisabled"
      @click.stop="onButtonClick"
    >
      {{ isEditing ? 'Confirm' : 'Add' }}
    </button>
  </div>
</template>
