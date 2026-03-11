import { useState } from "react"
import AddTask from "./AddTask.jsx"
import TasksCount from "./TasksCount.jsx"
import TaskList from "./TasksList.jsx"

function TaskManager() {
    //state
    let [tasks,setTasks]=useState([]);

    //add new Task
    const addNewTask=(taskObj)=>{
        setTasks([...tasks,taskObj])
    }

  return (
    <div>
        <h1 className="text-7xl text-blue-300 mb-10">Task Manager</h1>
        <div className="flex justify-around">
            <AddTask addNewTask={addNewTask} />
            <TaskList tasks={tasks} />
            <TasksCount tasks={tasks} />
        </div>
    </div>
  )
}

export default TaskManager