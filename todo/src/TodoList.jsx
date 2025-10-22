import React, { useState } from 'react'

function TodoList() {

    const [task, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("")

    function handleInput(event) {
        setNewTask(event.target.value)
    }

    function addTask() {
        if (newTask.trim() !== "") {
            setTasks(t => [...t, newTask]);
            setNewTask("")
        }
    }
    function deleteTask(index) {
        const updatedTask = task.filter((element, i) => i !== index)
        setTasks(updatedTask);
    }

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...task];
            [updatedTasks[index], updatedTasks[index - 1]] =
                [updatedTasks[index - 1], updatedTasks[index]]
            setTasks(updatedTasks);
        }

    }
    function moveTaskDown(index) {
        if (index < task.length - 1) {
            const updatedTasks = [...task];
            [updatedTasks[index], updatedTasks[index + 1]] =
                [updatedTasks[index + 1], updatedTasks[index]]
            setTasks(updatedTasks);
        }
    }

    return (
        <div className='todolist'    >
            <h1>To-Do List</h1>
            <div>
                <input type="text"
                    placeholder='Enter A  Task '
                    value={newTask}
                    onChange={handleInput}
                />
                <button className='add-Task' onClick={addTask} >
                    Add Task
                </button>
            </div>
            <ol>
                {task.map((task, index) =>
                    <li key={index} >
                        <span className='text' > {task}</span>
                        <button className='delete-button' onClick={() => deleteTask(index)} >
                            Delete
                        </button>
                        <button className='moveup-button' onClick={() => moveTaskUp(index)} >
                            👆
                        </button>

                        <button className='movedown-button' onClick={() => moveTaskDown(index)} >
                            👇
                        </button>
                    </li>
                )}
            </ol>
        </div>
    )
}

export default TodoList 