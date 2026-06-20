import { useEffect, useState } from "react";
import AxiosInstance from "../api";

function Home(){
    const [todos, setTodos] = useState([])
    const [title, setTitle] = useState("");
    const [discription, setDiscription] = useState("");

    const GetData = () => {
        try{
            AxiosInstance.get(`todo/`).then((res) => {
                setTodos(res.data)
                console.log(res.data)
            })
        }
        catch (error){
            console.log(error)
        }
        finally{
            console.log("Successfully Get Todo List")
        }
    }

    const createTodo = (e) => {
        e.preventDefault();

        try{
            AxiosInstance.post("todo/", {
                title: title,
                discription: discription,
                completed: false
            })
            .then((res) => {
                setTitle("");
                setDiscription("");
                GetData(); // refresh list
            })
            .catch((err) => console.log(err));
            }
        catch (error){
            console.log(error)
        }
        finally{
            console.log("Successfully Created Todo Task")
        }
    };

    const deleteTodo = (id) => {
        try{
            AxiosInstance.delete(`todo/${id}/`)
            .then((res) => {
                GetData()
            })
            .catch((err) => console.log(err));
            }
        catch (error){
            console.log(error)
        }
        finally{
            console.log("Successfully Delete Todo Task")
        }
    };

    const completeTodo = (todo) => {
        try{
            AxiosInstance.put(`todo/${todo.id}/`, {
                title: todo.title,
                discription: todo.discription,
                completed: !todo.completed
            })
            .then((res) => {
                GetData()
            })
            .catch((err) => console.log(err));
            }
        catch (error){
            console.log(error)
        }
        finally{
            console.log("Successfully Delete Todo Task")
        }
    };

    useEffect(()=>{
        GetData()
    },[])

    return <div>
        <h1>My Todo List</h1>
        {todos.map((todo) => {
            return (
                <div key={todo.id}>
                    <h3>{todo.title}</h3>
                    <p>{todo.discription}</p>
                    <p>Status: {todo.completed ? "Done ✅" : "Pending ⏳"}</p>
                    <button onClick={()=> deleteTodo(todo.id)}>Delete</button>
                    <button onClick={()=> completeTodo(todo)}>Completed</button>
                </div>
            )
        })}
        <form onSubmit={createTodo}>
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                type="text"
                placeholder="Description"
                value={discription}
                onChange={(e) => setDiscription(e.target.value)}
            />

            <button type="submit">Add Todo</button>
        </form>
    </div>
}

export default Home