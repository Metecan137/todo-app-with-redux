import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../../features/store"
import { clearCompleted, selectTodos, toggleFilter } from "../../features/todos/todosSlice"
import { useEffect } from "react"

function Footer() {
    const items = useSelector(selectTodos)
    const itemsLeft = items.filter((item) => !item.completed).length

    const activeFilter = useSelector((state: RootState) => state.todos.activeFilter)
    const dispatch = useDispatch()

    useEffect(() => {
        localStorage.setItem("activeFilter", activeFilter ?? "all")
    },[activeFilter])

    return (
        <footer className="footer">
            <span className="todo-count">
                <strong>{itemsLeft} </strong>
                item{itemsLeft > 1 && "s"} left
            </span>

            <ul className="filters">
                <li>
                    <a href="#/" className={activeFilter === "all" ? "selected" : ""} onClick={() => dispatch(toggleFilter("all"))}>All</a>
                </li>
                <li>
                    <a href="#/" className={activeFilter === "active" ? "selected" : ""} onClick={() => dispatch(toggleFilter("active"))}>Active</a>
                </li>
                <li>
                    <a href="#/" className={activeFilter === "completed" ? "selected" : ""} onClick={() => dispatch(toggleFilter("completed"))}>Completed</a>
                </li>
            </ul>

            <button className="clear-completed" onClick={() => dispatch(clearCompleted())}>
                Clear completed
            </button>
        </footer>
    )
}

export default Footer