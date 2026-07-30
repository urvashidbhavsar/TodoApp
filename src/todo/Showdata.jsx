import React from 'react'

const Showdata = ({ todos, deleteTodo, editTodo }) => {
    return (
        <>
            <div className="mt-4">
                {
                    todos.length === 0 ? (
                        <h5>No Todos Found</h5>
                    ) : (
                        todos.map((todo) => (
                            <div key={todo.id} className="d-flex justify-content-between align-items-center border p-2 mb-2 rounded">
                                <h5>{todo.text}</h5>
                                <div>
                                    <button className='btn btn-warning me-2' onClick={() => editTodo(todo)}>
                                        ✏️
                                    </button>
                                    <button className='btn btn-danger' onClick={() => deleteTodo(todo.id)}>
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        ))
                    )
                }
            </div >
        </>
    )
}

export default Showdata
