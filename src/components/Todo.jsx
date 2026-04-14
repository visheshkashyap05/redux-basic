import { useSelector } from "react-redux";
import AddFrom from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../features/todo/todoSlice";
import { marksAsDone } from "../features/todo/todoSlice";

export default function Todo() {
    const todos = useSelector((state) => state.todos);
    const dispatch = useDispatch();

    const deleteHandler = (id) => {
        dispatch(deleteTodo(id));
    };

    const markHandler = (id) => {
        dispatch(marksAsDone(id));
    };

    return (
        <>
            <AddFrom />
            <h2>Todo List</h2>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <span
                            style={
                                todo.isDone
                                    ? { textDecorationLine: "line-through" }
                                    : {}
                            }
                        >
                            {todo.task}
                        </span> &nbsp;
                        <button onClick={() => deleteHandler(todo.id)}>
                            Delete
                        </button> &nbsp;&nbsp;
                        <button onClick={() => markHandler(todo.id)}>
                            Mark as Done
                        </button>
                    </li>
                ))}
            </ul>
        </>
    );
}
