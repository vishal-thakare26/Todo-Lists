const addTodoBtn = document.getElementById("addTodoBtn")
const inputTag = document.getElementById("todoInput")
const todoListUl = document.getElementById("todoList")
const remaining = document.getElementById("remaining-count")
const clearCompletedBtn = document.getElementById("clearCompletedBtn")




let todoText; //this skould be populated when the user clicks on Add button
let todos = [];
let todosString = localStorage.getItem("todos")
// If we have todos in the localStorage, we will read it
if (todosString) {
    todos = JSON.parse(todosString)
    remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
}



const populatedTodos = () => {
    let string = "";
    for (const todo of todos) {
        string += ` <li id = "${todo.id}" class="todo-item" ${todo.isCompleted ? "completed" : ""}>
                    <input type="checkbox" class="todo-checkbox"  ${todo.isCompleted ? "checked" : ""}>
                    <span class="todo-text">${todo.title}</span>
                    <button class="delete-btn">×</button>
                    <button calss="filter-btn"></button>
                </li>`

    }
    todoListUl.innerHTML = string



    // Add the checkbox logic to popukate todos
    const todoCheckboxes = document.querySelectorAll(".todo-checkbox")

    todoCheckboxes.forEach((Element) => {
        Element.addEventListener("click", (e) => {
            if (e.target.checked) {
                Element.parentNode.classList.add("completed")
                //Grab this todo from todos array and update the todos arrays to set this todos isComplete attribute as true 
                todos = todos.map(todo => {
                    if (todo.id == Element.parentNode.id) {
                        return {
                            ...todo, isCompleted: true
                        }
                    }
                    else {
                        return todo
                    }

                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))

            }

            else {
                Element.parentNode.classList.remove("completed")
                //Grab this todo from todos array and update the todos arrays to set this todos isComplete attribute as false
                todos = todos.map(todo => {
                    if (todo.id == Element.parentNode.id) {
                        return {
                            ...todo, isCompleted: false
                        }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))

            }

        })
    })



    // Handle the clear completed button click
    clearCompletedBtn.addEventListener("click", () => {
        todos = todos.filter((todo) => todo.isCompleted == false)
        populatedTodos()

    })



// //  // Handle the All button
// //     let all = document.getElementById("all")
// //     all.addEventListener("click", () =>{
// //         active.classList.add("all")
// //         todos = todos.filter((todo) => todo.isCompleted == false || true)
// //         populatedTodos()
// //     })



//     // Handle the Active button
//     let active = document.getElementById("active")
//     active.addEventListener("click", () =>{
//         active.classList.add("active")
//         todos = todos.filter((todo) => todo.isCompleted == false)
//         populatedTodos()
//     })
    
// // Handle the Completed button
//     let completedBtn = document.getElementById("completedBtn")
//     completedBtn.addEventListener("click", () =>{
//         active.classList.add("completed")
//        todos = todos.filter((todo) => todo.isCompleted == true)
//         populatedTodos()

//     })
    





    // Handle the delete button
    let deleteBtns = document.querySelectorAll(".delete-btn")

    deleteBtns.forEach((Element) => {
        Element.addEventListener("click", (e) => {
            const confirmation = confirm("Do you want to delete this Todo")
            if (confirmation) {
                todos = todos.filter((todo) => {
                    return (todo.id) !== (e.target.parentNode.id)
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))
                populatedTodos()
            }

        })

    })

}


addTodoBtn.addEventListener("click", () => {
    todoText = inputTag.value
    if (todoText.trim().length < 4) {
        alert("You cannot add a todo that small !")
        return;
    }
    inputTag.value = ""
    let todo = {
        id: "todo-" + Date.now(),
        title: todoText,
        isCompleted: false
    }
    todos.push(todo)
    remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
    localStorage.setItem("todos", JSON.stringify(todos))
    populatedTodos()
})

populatedTodos()

