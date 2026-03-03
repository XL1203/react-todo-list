import {useState, useReducer} from 'react'
import {AddTask} from './components/AddTask/AddTask.jsx'
import {TaskList} from './components/TaskList/TaskList.jsx'
import {todoListReducer} from './reducer/todoListReducer.js'
import { TasksContext, TasksDispatchContext } from "./contexts/todoListContext.js";

let nextId = 0

function App() {
    // const [tasks, setTasks] = useState([])
    const [tasks, dispatch] = useReducer(todoListReducer, [])

    /**
     * useReducer 原理
     */
    // function useReducer(reducer, initState) {
    //     const [state, setState] = useState(initState);
    //
    //     function dispatch(action) {
    //         const nextState = reducer(state, action);
    //         setState(nextState)
    //     }
    //
    //     return [state, dispatch]
    // }


    function handleAdd(text) {
        if (!text.trim()) return
        // 1. 使用Set函数
        // setTasks([...tasks, { id: nextId++, text, checked: false }])

        // 2. 使用 dispatch
        dispatch({
            type: 'add',
            id: nextId++,
            text,
            checked: false
        })
    }

    function handleChange(task) {
        // setTasks(tasks.map(t => t.id === task.id ? task : t))

        dispatch({
            type: 'change',
            task
        })
    }

    function handleDelete(taskId) {
        // setTasks(tasks.filter(t => t.id !== taskId))

        dispatch({
            type: 'delete',
            id: taskId
        })
    }

    // return (
    //     <div style={{padding: '20px'}}>
    //         <h1>待办事项</h1>
    //         <AddTask handleAdd={handleAdd}/>
    //         <TaskList taskList={tasks} handleChange={handleChange} handleDelete={handleDelete}/>
    //     </div>
    // )

    return (
        <TasksContext.Provider value={tasks}>
            <TasksDispatchContext value={dispatch}>
                <div style={{padding: '20px'}}>
                    <h1>待办事项</h1>
                    <AddTask />
                    <TaskList />
                </div>
            </TasksDispatchContext>
        </TasksContext.Provider>
    )
}

export default App