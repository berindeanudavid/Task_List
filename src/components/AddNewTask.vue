<script setup>
import { ref } from "vue"
import { useTaskListStore } from "../stores/tasks.js"

const task = ref("")
const store = useTaskListStore()
const adding = ref(false)

function addItemAndClear(item) {
  if (item.length === 0) {
    return
  }
  store.addTask(item)
  task.value = ""
  adding.value = false
}
</script>

<template>
  <form
    v-if="adding"
    class="flex w-xl items-center bg-zinc-50 font-mono text-sm"
    @submit.prevent="addItemAndClear(task)"
  >
    <input
      v-model="task"
      type="text"
      class="h-10 rounded-sm bg-zinc-200"
      placeholder="Enter task name"
    />
    <button class="h-10 rounded-sm bg-green-100">
      <span class="p-2 text-green-500">
        <i class="bi bi-plus"></i>
        Add New Task
      </span>
    </button>
  </form>
  <span v-else class="flex w-xl items-center bg-zinc-50 font-mono text-sm">
    <button class="h-10 rounded-sm bg-violet-100" @click="adding = true">
      <span class="p-2 text-violet-500">
        <i class="bi bi-plus"></i>
        Add New Task
      </span>
    </button>
  </span>
</template>
