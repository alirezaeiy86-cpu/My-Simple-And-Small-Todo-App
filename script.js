const input=document.getElementById("input");
const button =document.getElementById("button");
let mylist = document.getElementById("mylist");

let todos=JSON.parse(localStorage.getItem("todos")) || [];

const refresh=document.getElementById("rfr");

 function renderTodo(){
    mylist.innerHTML="";
    todos.forEach( todo=> createTodoElement(todo));
 }

        
    


button.addEventListener("click",()=>{
    if (input.value .trim()===""){
        alert("This Must be Fill please")
        return;
    }

    const todo ={
        text: input.value,
        id : Date.now(),
        done:false

    };

    todos.push(todo);
    renderTodo();
    localStorage.setItem("todos",JSON.stringify(todos));
    
    input.value="";
});

async function loadAPI() {
    try {
        const res =await
        fetch("https://jsonplaceholder.typicode.com/users")
        if (!res.ok) throw new Error("Api failed");

        const users= await res.json();

        users.forEach(user=>{
            const exist=todos.some(t => t.text ===username);
            if (!exist){
                const todo={
                id:Date.now()*Math.random(),
                text:user.username,
                done:false,
              };
              todos.push(todo);
            }
            
        });
        localStorage.setItem("todos",JSON.stringify(todos));
        renderTodo();
        
    } catch (err) {
        console.log("API Error", err.message);
        
    }
    
}
document.addEventListener("DOMContentLoaded",()=>{
    renderTodo();
});
    


function createTodoElement(todo){
    let li =document.createElement("li");
    li.textContent=todo.text;
    li.classList.add("todo-item");
    li.setAttribute("draggable","true");
    li.addEventListener("dragstart",(e)=>{
        li.classList.add("dragging");
    });

    li.addEventListener("dragend",()=>{
        li.classList.remove("dragging");
        updateTodoOrder();
    });

   


    li.addEventListener("click",()=>{
        todo.done==true;
        todo.done =!todo.done;
        if (todo.done){
            li.classList.toggle("done");
        }
        
        localStorage.setItem("todos",JSON.stringify(todos));
    });



    li.addEventListener("dblclick",()=>{
        
        li.classList.add("removing")
       setTimeout(()=>{
         

        todos=todos.filter(t =>t.id !== todo.id  );
        localStorage.setItem("todos",JSON.stringify(todos));
        renderTodo();
       },500);
       

    });
    mylist.appendChild(li);

}

refresh.addEventListener("click",()=>{

loadAPI();
});
mylist.addEventListener("dragover",(e)=>{
    e.preventDefault();
    const afterElement=
    getDragAfterElement(mylist,e.clientY);

    const dragging=document.querySelector(".dragging");
    if (afterElement==null){
        mylist.appendChild(dragging);
    }else{
        mylist.insertBefore(dragging,afterElement);
    }
});

function getDragAfterElement(container,y){
    const draggableElement=
    [...container.querySelectorAll("li:not(.dragging)")];
    return draggableElement.reduce((closest,child)=>{
        const box =child.getBoundingClientRect();
        const offset= y - box.top - box.height / 2;
        if (offset <0 && offset>closest.offset){
            return{offset:offset,element:child};
        }else{
            return closest;
        }
    
    },{  offset:Number.NEGATIVE_INFINITY}).element;
      
}

function updateTodoOrder(){
    const newOrder=[];
    mylist.querySelectorAll("li").forEach(li=>{
        const todoText=
        li.firstChild.textContent;
        const todoItem=todos.find(t=>t.text===todoText);
        if (todoItem)newOrder.push(todoItem);

    });
    todos=newOrder;
    localStorage.setItem("todos",JSON.stringify(todos));

}

