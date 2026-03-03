import {useState, useContext} from "react";
import { TasksDispatchContext} from "../../contexts/todoListContext.js";

let nextId = 0

export function AddTask({handleAdd}) {
    const [text, setText] = useState('')
    const dispatch  = useContext(TasksDispatchContext)
    return (<div className="add-task">
        <input
            type="text"
            style={{width: '322px', height: '24px'}}
            value={text}
            onChange={(e) => setText(e.target.value)}
        />
        <button style={{width: '60px', height: '30px', marginLeft: '10px'}} onClick={() => {
            setText('')
            // handleAdd(text)
            dispatch({
                type: 'add',
                id: nextId++,
                text,
                checked: false
            })
        }}>添加</button>
    </div>)
}