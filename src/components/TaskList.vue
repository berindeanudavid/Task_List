<script setup>
import { useTaskListStore } from "../stores/tasks"
import { storeToRefs } from "pinia"

const store = useTaskListStore()
const { taskList } = storeToRefs(store)
const { toggleCompleted, toggleFavourite, deleteTask } = store
</script>

<template>
  <div class="h-100 w-xl bg-zinc-50">
    <div v-for="task in taskList" :key="task.id" class="flex w-xl items-center bg-zinc-100">
      <span @click.stop="toggleCompleted(task.id)">
        <i v-if="task.completed" class="bi bi-check-square-fill text-green-400"></i>
        <i v-else class="bi bi-square text-gray-500"></i>
      </span>
      <span
        :class="{ completed: task.completed, favourite: task.favourite }"
        class="px-2 font-mono text-lg"
        >{{ task.item }}</span
      >
      <div class="ml-auto flex gap-2">
        <span @click.stop="toggleFavourite(task.id)">
          <i v-if="task.favourite" class="bi bi-star-fill text-yellow-500"></i>
          <i v-else class="bi bi-star text-gray-500"></i>
        </span>
        <span @click="deleteTask(task.id)">
          <i class="bi bi-trash-fill text-red-500"></i>
        </span>
      </div>
    </div>
  </div>
</template>
