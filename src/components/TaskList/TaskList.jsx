import { useContext } from "react";
import { TasksContext } from "../../contexts/todoListContext.js";
import {Task} from "../Task/Task.jsx"

export function TaskList({taskList, handleChange, handleDelete}) {
    // 方法一. 使用 props传值
    // const list = taskList

    // 方法二. 使用
    const list = useContext(TasksContext)
    return (
        <div style={{ marginTop: '20px'}}>
            {
                list.map((item, index) => {
                    return (
                        <div key={item.id} style={{marginTop: index !==0 ? '10px' : 0}}>
                            {/*方法一*/}
                            {/*<Task task={item} handleChange={handleChange} handleDelete={handleDelete}></Task>*/}

                            {/*方法二*/}
                            <Task task={item} ></Task>
                        </div>
                    )
                })
            }
        </div>
    )
}