import {createApi, fetchBaseQuery}   from "@reduxjs/toolkit/query/react";

export const todosApi=createApi({
    reducerPath:'todos',
    // esto es como el Base URL de axios
    baseQuery:fetchBaseQuery({
        baseUrl:'http://jsonplaceholder.typicode.com'
    }),
    endpoints:(builder)=>({
        getTodos:builder.query({
            query:()=>'/todos'
        }),
        getTodo:builder.query({
            query:(todoId)=>`/todos/${todoId}`
        })
    })
})

export const  { useGetTodosQuery,useGetTodoQuery } =todosApi;
