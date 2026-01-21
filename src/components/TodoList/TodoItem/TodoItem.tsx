import React from "react";

import Button from "../../Button/Button";
import type { ListObjectType } from "../../../utils/constants/default_list";

import "./todoitem_style.scss";

type TodoItemProps = {
    todo: ListObjectType;
    checkTodo: (id: ListObjectType["id"]) => void;
    deleteTodo: (id: ListObjectType["id"]) => void;
    selectTodoIdForEdit: (id: ListObjectType["id"]) => void;
};

const TodoItem: React.FC<TodoItemProps> = ({
    todo,
    checkTodo,
    deleteTodo,
    selectTodoIdForEdit,
}) => {
    return (
        <div className="todo_item_container">
            <div>
                <div
                    aria-hidden
                    style={{
                        opacity: todo.checked ? 0.5 : 1,
                        textDecoration: todo.checked ? "line-through" : "none",
                    }}
                    onClick={() => checkTodo(todo.id)}
                    className="todo_item_title"
                >
                    {todo.name}
                </div>
                <div aria-hidden className="todo_item_description">
                    {todo.description}
                </div>
            </div>
            <div className="todo_item_button_container">
                <Button
                    color="orange"
                    onClick={() => selectTodoIdForEdit(todo.id)}
                >
                    EDIT
                </Button>
                <Button color="red" onClick={() => deleteTodo(todo.id)}>
                    DELETE
                </Button>
            </div>
        </div>
    );
};

export default TodoItem;
