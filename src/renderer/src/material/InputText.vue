<template>
  <input
    class="p-2 text-white poppins border-none shadow-xl bg-secondary rounded-full border-tertiary border-1 border-solid"
    v-model="model"
    type="text"
    autocomplete="true"
  />
</template>

<script lang="ts" setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    required: true,
    type: String
  }
})

const emit = defineEmits(['update:modelValue'])
const model = computed({
  get() {
    return props.modelValue
  },
  set(val: any) {
    emit('update:modelValue', val as string)
  }
})
</script>
