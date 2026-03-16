import { useDispatch, useSelector } from "react-redux"
import { addTodoBackend } from "../../features/todos/todosSlice"
import { useForm } from "react-hook-form"
import type { AppDispatch, RootState } from "../../features/store"
import Error from "../ErrorMessage"

interface todoType {
    todo: string
}

function Form() {
    const dispatch = useDispatch<AppDispatch>()
    const {register, handleSubmit, reset} = useForm<todoType>()
    const error = useSelector((state: RootState) => state.todos.addNewTodo.error)

    const onSubmit = (data: todoType) => {
        if(!data.todo.trim()) return
        dispatch(addTodoBackend(data.todo))
        reset()
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} style={{display: "flex", alignItems:"center"}}>
            <input className="new-todo" placeholder="What needs to be done?" {...register("todo")} autoFocus/>
            {
                error && <Error message={error}/>
            }
        </form>
    )
}

export default Form