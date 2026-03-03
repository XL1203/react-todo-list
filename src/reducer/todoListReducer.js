export function todoListReducer(tasks, action) {
    switch (action.type) {
        case 'add': {
            return [...tasks, {id: action.id, text: action.text, checked: action.checked}]
        }
        case 'change': {
            return tasks.map(t => t.id === action.task.id ? action.task : t)
        }
        case 'delete': {
            return tasks.filter(t => t.id !== action.id)
        }
        default: {
            throw Error('未知 action：' + action.type);
        }
    }
}