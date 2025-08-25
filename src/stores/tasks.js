import {defineStore} from "pinia";

export const useTaskListStore = defineStore('taskList',{
  state: () => ({
    taskList: [],
    id: 0,
  }),
  actions: {
    addTask(item){
      this.taskList.push({item, id: this.id++, completed:false, favourite:false})
    },
    deleteTask(taskID){
      this.taskList = this.taskList.filter((object) => {
        return object.id !== taskID
      })
    },
    toggleCompleted(taskID){
      const task = this.taskList.find((object) => object.id === taskID)
      if(task){
        task.completed=!task.completed
      }
    },
    toggleFavourite(taskID){
      const task = this.taskList.find((object) => object.id === taskID)
      if(task){
        task.favourite=!task.favourite
      }
    }
  }
})