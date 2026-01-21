import React from "react";

import TodoItem from "./TodoItem/TodoItem";
import type { ListObjectType } from "../../utils/constants/default_list";
import TodoPanel from "../TodoPanel/TodoPanel";

type TodoListProps = {
    todos: Array<ListObjectType>;
    todoIdForEdit: ListObjectType["id"] | null;
    checkTodo: (id: ListObjectType["id"]) => void;
    deleteTodo: (id: ListObjectType["id"]) => void;
    selectTodoIdForEdit: (id: ListObjectType["id"]) => void;
    changeTodo: ({
        name,
        description,
    }: Omit<ListObjectType, "checked" | "id">) => void;
};

const TodoList: React.FC<TodoListProps> = ({
    todos,
    checkTodo,
    changeTodo,
    deleteTodo,
    selectTodoIdForEdit,
    todoIdForEdit,
}) => {
    return (
        <div>
            {todos.map((todo) => {
                if (todo.id === todoIdForEdit)
                    return (
                        <TodoPanel
                            key={todo.id}
                            mode="edit"
                            editTodo={{
                                name: todo.name,
                                description: todo.description,
                            }}
                            changeTodo={changeTodo}
                        />
                    );
                return (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        checkTodo={checkTodo}
                        deleteTodo={deleteTodo}
                        selectTodoIdForEdit={selectTodoIdForEdit}
                    />
                );
            })}
        </div>
    );
};

export default TodoList;
