function TasksCount({tasks}) {
  return (
    <div>
        <h1 className="text-4xl text-amber-400">Tasks Count</h1>
        <p className="text-3xl mt-5">{tasks.length}</p>
    </div>
  )
}

export default TasksCount