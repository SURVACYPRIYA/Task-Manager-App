function TaskList({tasks}) {  //destructuring tasks

  return (
    <div>
      <h1 className="text-4xl text-amber-400">List of Tasks</h1>

      {  //ternary operator(condition?if:elseif)
          tasks.length === 0 ?
            <p className="text-red-600 text-3xl mt-5">Empty</p>:
            tasks.map((taskObj,index) =><p className="text-4xl" key={index}>{taskObj.taskName}</p>)
      }

    </div>
  )
}

export default TaskList