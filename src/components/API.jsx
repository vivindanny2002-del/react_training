import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Usestate from './UseStateComp';
import { AllCommunityModule } from 'ag-grid-community';
import { AgGridProvider, AgGridReact } from 'ag-grid-react';

function API() {
    // api => Application Programming Interface
    // it is like a intermediator b/w frontend and backend
    // http methods => get, post,put, patch, delete
    // api returns JSON format

    const [todos, setTodos] = useState()
    const modules = [AllCommunityModule];
    const [col, setCol] = useState([
        { field: "id", flex: 1, filter: false },
        { field: "title", flex: 2, headerName: "Task Name" },
        { field: "userId" },
        { field: "completed" }
    ])
    function getTodos() {
        axios.get("https://jsonplaceholder.typicode.com/todos")
            .then(res => {
                console.log(res.data);
                setTodos(res.data)
            })
    }

    useEffect(() => {
        getTodos()
    }, [])

    return (
        <div>
            {/* {todos && todos.map(i => (
        <div>{i.userId}--{i.id}--{i.title}
            </div>
      ))} */}
            <AgGridProvider modules={modules}>
                <div style={{ height: "500px" }}>
                    <AgGridReact
                        rowData={todos}
                        columnDefs={col}
                        pagination
                        paginationPageSize={10}
                        paginationPageSizeSelector={[10, 15, 25, 55]}

                        defaultColDef={
                            {
                                flex: 1,
                                filter: true
                            }
                        }

                    />
                </div>
            </AgGridProvider>
        </div>
    )
}

export default API
