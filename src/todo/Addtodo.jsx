import React, { useState } from 'react'
import Showdata from './Showdata'

const Addtodo = () => {
    const [input, setInput] = useState({
        text: "",
    })
    const [todo, setTodo] = useState([])
    const [editId, setEditId] = useState(null)
    // handle input change
    const addTodo = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value })
    }
    // handle add todo
    const handleAddTodo = () => {
        if (input.text.trim() === "") return;

        if (editId !== null) {
            const updatedTools = todo.map((e) =>
                e.id === editId ? { ...e, text: input.text } : e
            )
            setTodo(updatedTools)
            setEditId(null)
        } else {
            // add todo
            const newtodo = {
                id: Date.now(),
                text: input.text
            }
            setTodo([...todo, newtodo])
        }
        setInput({ text: "" })
    }
    // delete data
    const deleteTodo = (id) => {
        const filteredTodo = todo.filter((e) => e.id !== id)
        setTodo(filteredTodo)
    }
    // edit todo
    const editTodo = (todo) => {
        setInput({ text: todo.text })
        setEditId(todo.id)
    }
    return (
        <>
            <div className="container">
                <h2 className='text-center py-3'>Todo List</h2>
                <div className="row">
                    <div className="col-10">
                        <input type="text" className='form-control' name="text" value={input.text} placeholder='Enter todo' onChange={addTodo} />
                    </div>
                    <div className='col-2'>
                        <button className='btn btn-outline-primary w-100' onClick={handleAddTodo}>
                            {editId !== null ? "Update" : "Add"}
                        </button>
                    </div>
                </div>

                <Showdata todos={todo} deleteTodo={deleteTodo} editTodo={editTodo} />
            </div>
        </>
    )
}

export default Addtodo
