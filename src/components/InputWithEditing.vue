<script setup lang="ts">
import { useTemplateRef } from 'vue';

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

const domInputRef = useTemplateRef<HTMLInputElement>('input-text');

const onTextInput = (input: unknown) => {
  const event = input as InputEvent;
  console.log('> InputWithEditing -> onTextInput - value:', event);
  model.value = (event.target as HTMLInputElement).value;
};

const onTextInputEnter = () => {
  console.log('> InputWithEditing -> onTextInputEnter:');
  if (domInputRef.value?.value === '') return;
  emits('add');
};

const onButtonClick = () => {
  console.log('> InputWithEditing -> onButtonClick:');
  if (props.isEditing)
    emits('confirm');
  else emits('add');
};

defineExpose({
  resetInput: (text: string = '') => {
    console.log('> InputWithEditing -> resetInput', text);
    if (domInputRef.value) domInputRef.value.value = text;
  },
});

</script>
<template>
  <div>
    <input
      ref='input-text'
      @input.stop="onTextInput"
      @keyup.enter.stop="onTextInputEnter"
      type="text"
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
