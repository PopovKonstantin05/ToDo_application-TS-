import React from "react";

import Button from "../Button/Button";
import todo_item from "../../utils/constants/default_item";
import type { ListObjectType } from "../../utils/constants/default_list";

import "./todopanel_style.scss";

type AddTodoPanelProps = {
    mode: "add";
    addTodo: ({
        name,
        description,
    }: Omit<ListObjectType, "checked" | "id">) => void;
};

type EditTodoPanelProps = {
    mode: "edit";
    editTodo: Omit<ListObjectType, "id" | "checked">;
    changeTodo: ({
        name,
        description,
    }: Omit<ListObjectType, "checked" | "id">) => void;
};

type TodoPanelProps = AddTodoPanelProps | EditTodoPanelProps;

const TodoPanel: React.FC<TodoPanelProps> = (props) => {
    const isEdit = props.mode === "edit";

    const [todo, setTodo] = React.useState(isEdit ? props.editTodo : todo_item);

    const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setTodo({ ...todo, [name]: value });
    };

    const onClick = () => {
        const todoItem = { name: todo.name, description: todo.description };
        if (isEdit) {
            return props.changeTodo(todoItem);
        }

        props.addTodo(todoItem);
        setTodo(todo_item);
    };

    return (
        <div className="todo_panel_container">
            <div className="fields_container">
                <div className="field_container">
                    <label htmlFor="name">
                        <div>name</div>
                        <input
                            type="text"
                            id="name"
                            value={todo.name}
                            name="name"
                            onChange={onChange}
                        />
                    </label>
                </div>
                <div className="field_container">
                    <label htmlFor="description">
                        <div>description</div>
                        <input
                            type="text"
                            id="description"
                            value={todo.description}
                            name="description"
                            onChange={onChange}
                        />
                    </label>
                </div>
            </div>
            <div className="button_container">
                {!isEdit && (
                    <Button color="blue" onClick={onClick}>
                        ADD
                    </Button>
                )}
                {isEdit && (
                    <Button color='orange' onClick={onClick}>
                        EDIT
                    </Button>
                )}
                
            </div>
        </div>
    );
};

export default TodoPanel;
