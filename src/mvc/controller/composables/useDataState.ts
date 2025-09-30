import { DataState } from '@/constants/enum';
import type { Ref } from 'vue';
import { ref, computed } from 'vue';

export const useDataState = <T>(data: Ref<T>, initialState: DataState = DataState.EMPTY) => {
  const error = ref<string>('');
  const state = ref<DataState>(initialState);
  return {
    data,
    error,
    state,
    isErrorComputed: () => computed(() => state.value === DataState.ERROR),
    isLoadingComputed: () => computed(() => state.value === DataState.LOADING),
    isUpdatingComputed: () => computed(() => state.value === DataState.UPDATING),
    isSuccessComputed: () => computed(() => state.value === DataState.SUCCESS),
    isSendingComputed: () => computed(() => state.value === DataState.SENDING),
  };
};
