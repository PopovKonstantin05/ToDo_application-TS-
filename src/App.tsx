import React from "react";

import Header from "./components/Header/Header";
import TodoPanel from "./components/TodoPanel/TodoPanel";
import TodoList from "./components/TodoList/TodoList";
import todo_list from "./utils/constants/default_list";
import type { ListObjectType } from "./utils/constants/default_list";

import "./App.scss";

const App: React.FC = () => {
    const [todos, setTodos] = React.useState(todo_list);
    const [todoIdForEdit, setTodoIdForEdit] = React.useState<
        ListObjectType["id"] | null
    >(null);

    const selectTodoIdForEdit = (id: ListObjectType["id"]) => {
        setTodoIdForEdit(id);
    };

    const addTodo = ({
        name,
        description,
    }: Omit<ListObjectType, "checked" | "id">) => {
        setTodos([
            ...todos,
            {
                id: todos.length !== 0 ? todos[todos.length - 1].id + 1 : 1,
                description,
                name,
                checked: false,
            },
        ]);
    };

    const checkTodo = (id: ListObjectType["id"]) => {
        setTodos(
            todos.map((todo) => {
                if (todo.id === id) {
                    return { ...todo, checked: !todo.checked };
                }

                return todo;
            }),
        );
    };

    const deleteTodo = (id: ListObjectType["id"]) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    const changeTodo = ({
        name,
        description,
    }: Omit<ListObjectType, "checked" | "id">) => {
        setTodos(
            todos.map((todo) => {
                if (todo.id === todoIdForEdit) {
                    return { ...todo, name, description };
                }

                return todo;
            }),
        );
        setTodoIdForEdit(null);
    };

    return (
        <div className="app_container">
            <div className="container">
                <Header todoCount={todos.length} />
                <TodoPanel mode="add" addTodo={addTodo} />
                <TodoList
                    todos={todos}
                    todoIdForEdit={todoIdForEdit}
                    checkTodo={checkTodo}
                    deleteTodo={deleteTodo}
                    selectTodoIdForEdit={selectTodoIdForEdit}
                    changeTodo={changeTodo}
                />
            </div>
        </div>
    );
};

export default App;
