import { createSlice, nanoid, createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import axios from "axios";

interface TodoItems {
    id:string
    title: string
    completed: boolean
}

export const getTodosAsync = createAsyncThunk("todos/getTodosAsync", async () => {
    const res = await axios(`${import.meta.env.VITE_API_URL}/todos`)
    return res.data
})

export const addTodoBackend = createAsyncThunk("todos/addTodoBackend", async (title: string) => {
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/todos`, {title})
    return res.data
})

export const updateTodo= createAsyncThunk("todos/updateTodo", async ({id, completed}: {id: string, completed: boolean}) => {
    const res = await axios.patch(`${import.meta.env.VITE_API_URL}/todos/${id}`, {completed: !completed})
    return res.data
})

export const deleteTodo = createAsyncThunk("todos/deleteTodo", async (id: string) => {
    const res = await axios.delete(`${import.meta.env.VITE_API_URL}/todos/${id}`)
    return res.data
})


export const todosSlice = createSlice({
    name: "todos",
    initialState: {
        items: [] as TodoItems[],
    activeFilter: localStorage.getItem("activeFilter"),
    isLoading: false,
    error: null as string | null,
    addNewTodo: {
        error: null as string | null,
    }
},

    reducers: {
        // addTodo: (state, action) => {//prepare methodu yazılarak gelen payload düzenlenebilir merak ediyosan claude ai todoapp sohbetinde anlatıyor
        //     state.items.push({
        //         id: nanoid(),
        //         title: action.payload,
        //         completed: false
        //     })
        // },
        // toggle: (state, action) => {
        //     const todo = state.items.find((item) => item.id === action.payload)
        //     if (todo) {
        //         todo.completed = !todo.completed
        //     }
        // },
        // deleteTodo: (state, action) => {
        //     state.items = state.items.filter((item) => item.id !== action.payload)
        // },
        toggleFilter: (state, action) => {
            state.activeFilter = action.payload
            console.log(state.activeFilter)
        },
        clearCompleted: (state) => {
            state.items = state.items.filter((item) => !item.completed)
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getTodosAsync.pending, (state) => {
            state.isLoading = true
        })
        .addCase(getTodosAsync.fulfilled, (state, action) => {
            state.isLoading = false
            state.items = action.payload
        })
        .addCase(getTodosAsync.rejected, (state, action) => {
            state.isLoading = false
            state.error = action.error.message ?? null
        })
        .addCase(addTodoBackend.fulfilled, (state, action) => {
            state.items.push(action.payload)
        })
        .addCase(addTodoBackend.rejected, (state, action) => {
            state.addNewTodo.error = action.error.message ?? null
        })
        .addCase(updateTodo.fulfilled, (state, action) => {
            state.items = state.items.map((item) => {
                if (item.id === action.payload.id) {
                    return action.payload
                }
                return item
            })
        })
        .addCase(deleteTodo.fulfilled, (state, action) => {
            state.items = action.payload
        })
    }

})

//bu alttaki 2 örnekteki gibi selectorleri kodları eğer başka yerdede kullanmamız gerekiceksen kullanmak faydalı ama tek yerde kullanıcaksak çokda gerekli değil
export const selectTodos = (state: RootState) => state.todos.items //buradaki state global storedan gelen state redurcedaki global stateyi şekillendirmek için kullandığımız state ile karıştırma
export const renderItems = (state: RootState) => {
    if (state.todos.activeFilter === "active") {
        return state.todos.items.filter((item) => !item.completed)//filter her zaman true yapanı return eder
    } else if (state.todos.activeFilter === "completed"){
        return state.todos.items.filter((item) => item.completed)
    }
    return state.todos.items
}
export default todosSlice.reducer
export const {toggleFilter, clearCompleted} = todosSlice.actions