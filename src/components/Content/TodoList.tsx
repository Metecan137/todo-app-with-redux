import { useDispatch, useSelector } from "react-redux"
import { renderItems, getTodosAsync, updateTodo, deleteTodo } from "../../features/todos/todosSlice"
import { useEffect } from "react"
import type { AppDispatch, RootState } from "../../features/store"
import Loading from "../Loading"
import ErrorMessage from "../ErrorMessage"

function TodoList() {
    const items = useSelector(renderItems)
    const dispatch = useDispatch<AppDispatch>()
    const isLoading = useSelector((state: RootState) => state.todos.isLoading)
    const error = useSelector((state: RootState) => state.todos.error)
    console.log(items)
    useEffect(() => {
        dispatch(getTodosAsync())
    }, [])

    if (isLoading) {
        return <Loading/>
    }

    if (error) {
        return <ErrorMessage message={error}/>
    }
    return (
        <ul className="todo-list">
            {/*<li className="completed">
              <div className="view">
                  <input className="toggle" type="checkbox" />
                  <label>Learn JavaScript</label>
                  <button className="destroy"></button>
              </div>
          </li> */}
            {
                items.map(item => (
                    <li key={item.id} className={item.completed ? "completed" : ""}>
                        <div className="view">
                            <input className="toggle" type="checkbox" onChange={() => dispatch(updateTodo(item))} checked={item.completed} />
                            <label>{item.title}</label>
                            <button className="destroy" onClick={() => dispatch(deleteTodo(item.id))}></button>
                        </div>
                    </li>
                ))
            }
        </ul>
    )
}

export default TodoList