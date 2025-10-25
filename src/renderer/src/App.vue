<template>
  <main class="min-h-100vh bg-secondary w-full overflow-hidden p-2 flex flex-col justify-between">
    <header class="flex flex-row items-center flex-wrap w-full gap-3">
      <InputText class="flex-1" v-model="input.name" placeholder="Name..." />
      <InputText class="flex-1" v-model="input.value" placeholder="Value..." />
      <IconNegative @click.prevent.stop="onItem('-')" class="text-white cursor-pointer w-7 h-7" />
      <IconAdd @click.prevent.stop="onItem('+')" class="text-white cursor-pointer w-7 h-7" />
    </header>
    <section
      class="flex mt-2 poppins text-white bg-tertiary flex-col w-full h-80vh overflow-y-auto overflow-x-hidden"
    >
      <div
        :class="[item.type === '+' ? 'bg-green' : 'bg-red']"
        class="flex p-2 bg-opacity-20 transition-colors w-full justify-between items-center"
        v-for="(item, index) in list"
        :key="index"
      >
        <h2 class="flex-1 truncate text-sm">{{ item.name }}</h2>
        <p class="flex-1 truncate text-sm">{{ item.date }}</p>
        <p class="flex-1 truncate text-sm">{{ item.value.toFixed(2) }}</p>
        <IconDelete
          @click.prevent.stop="onDelete(item)"
          class="text-white cursor-pointer w-5 h-5"
        />
      </div>
    </section>
    <footer class="flex poppins items-center text-white flex-row justify-end w-full gap-3">
      <p>Total</p>
      <p>{{ output.total.toFixed(2) }}</p>
      <IconReset @click.prevent.stop="onReset" class="text-white cursor-pointer w-5 h-5 ml-12" />
    </footer>
  </main>
</template>

<script setup lang="ts">
import { v4 as uuidv4 } from 'uuid'
import { tryOnMounted, tryOnUnmounted } from '@vueuse/core'
import { useIPC } from './use/ipc'
import { reactive, ref } from 'vue'
import { useEnv } from './use/env'
import { useDate } from './use/date'
import InputText from './material/InputText.vue'
import IconAdd from './icons/IconAdd.vue'
import { Data, ListItem } from './types'
import IconDelete from './icons/IconDelete.vue'
import IconReset from './icons/IconReset.vue'
import IconNegative from './icons/IconNegative.vue'

const ipc = useIPC()
const env = useEnv()
const date = useDate()

const input = reactive({
  name: '',
  date: date.get(),
  value: ''
})
const output = reactive({
  total: 0
})
const list = ref<ListItem[]>([])

const startData = () => {
  ipc
    .data()
    .get('data')
    .then((data) => {
      if (!data) return

      const _data = data as Data

      output.total = _data.total
      list.value = _data.list
    })
    .catch(() => {})
}

const saveData = () => {
  ipc
    .data()
    .set('data', { ...output, list: list.value } as Data)
    .then((_) => {})
    .catch(() => {})
}

tryOnMounted(() => {
  if (!env.isDev()) startData()
})

tryOnUnmounted(() => {
  if (!env.isDev()) saveData()
})

// TODO: temporary auto-save data
if (!env.isDev()) {
  setInterval(() => {
    saveData()
  }, 3 * 1000)
}

const onItem = (type: '-' | '+') => {
  if (!input.name || !input.value) return

  const value = Number(input.value)

  list.value.push({
    id: uuidv4(),
    name: input.name,
    date: date.get(),
    type,
    value
  })

  output.total = type === '+' ? value + output.total : output.total - value

  input.name = ''
  input.date = date.get()
  input.value = ''
}

const onDelete = (item: ListItem) => {
  output.total = item.type === '+' ? output.total - item.value : item.value + output.total

  list.value = list.value.filter(({ id }) => id !== item.id)
}

const onReset = () => {
  ipc
    .data()
    .remove('data')
    .finally(() => {
      input.name = ''
      input.date = date.get()
      input.value = ''

      output.total = 0

      list.value = []
    })
    .catch(() => {})
}
</script>
