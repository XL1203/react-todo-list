import {useState, useContext } from "react";
import { TasksDispatchContext } from "../../contexts/todoListContext.js";

export function Task({task, handleChange, handleDelete}) {
    const [isEdit, setIsEdit] = useState(false)
    const [value, setValue] = useState(task.text)
    const dispatch = useContext(TasksDispatchContext)

    function handleSave() {
        setIsEdit(false)
        // handleChange({
        //     ...task,
        //     text: value
        // })

        dispatch({
            type: 'change',
            task: {
                ...task,
                text: value
            }
        })
    }

    function handleCancel() {
        setIsEdit(false)
        setValue(task.text)
    }

    let content = null
    if (isEdit) {
        content = (
            <div style={{display: 'flex'}}>
                <input type="text" value={value} onChange={(e) => setValue(e.target.value)} style={{width: '200px'}}/>
                <button style={{marginLeft: '10px'}} onClick={handleSave}>保存</button>
                <button style={{marginLeft: '10px'}} onClick={handleCancel}>取消</button>
            </div>
        )
    } else {
        content = (
            <div style={{display: 'flex'}}>
                <input
                    type="checkbox"
                    checked={task.checked}
                    onChange={e => {
                        // handleChange({
                        //     ...task,
                        //     checked: e.target.checked
                        // });
                        dispatch({
                            type: 'change',
                            task: {
                                ...task,
                                checked: e.target.checked
                            }
                        })
                    }}
                />
                {task.text}
                <button style={{marginLeft: '10px'}} onClick={() => setIsEdit(true)}>编辑</button>
            </div>
        )
    }
    return (
        <div style={{display: 'flex'}}>
            {content}
            <button style={{marginLeft: '10px'}} onClick={() => {
                // handleDelete(task.id)

                dispatch({
                    type: 'delete',
                    id: task.id
                })
            }}>删除</button>
        </div>
    )
}