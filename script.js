//Accessing HTML elements
const inputBox = document.getElementById("inputBtn");
const addBtn = document.getElementById("addBtn");
const ToDoList = document.getElementById("ToDoList");


//function to add element

let currentLi = null;

addBtn.addEventListener("click" , ()=>{
    if(inputBox.value.trim()===""){
        alert("You must write something bitch");
        return false;
    }
    // Creating list item and paragraph
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox"; 
    checkbox.classList.add("checkbox");

    const p = document.createElement("p");
    p.textContent = inputBox.value;
    
    if(addBtn.value === "Edit"){
        currentLi.firstChild.textContent = inputBox.value;
        addBtn.value = "Add";
        inputBox.value = "";
        return;
    }


    //Creating Delete and Edit button
     const editbtn = document.createElement("button");
    editbtn.textContent = "Edit";

    const deletebtn = document.createElement("button");
    deletebtn.textContent = "Delete";

    editbtn.classList.add("button" , "editbtn");
    deletebtn.classList.add("button" , "delbtn");

    

  //Appending Elements
  li.appendChild(checkbox);
    li.appendChild(p);
    li.appendChild(editbtn);
    li.appendChild(deletebtn);
    ToDoList.appendChild(li);
    li.classList.add("li");
    inputBox.value = "";
});

let p = "";
ToDoList.addEventListener("click" , (e)=>{
    if(e.target.classList.contains("delbtn")){
        e.target.parentElement.remove();
    }
    if(e.target.classList.contains("editbtn")){
      currentLi = e.target.parentElement;
      let li = e.target.parentElement; // gets the li
      let textTask = li.childNodes[0].textContent.trim(); // gets the text only , ignoring the buttons
      inputBox.value= textTask;
      currentLi = e.target.parentElement;
      addBtn.value = "Edit";
      inputBox.focus();
 }

   if (e.target.type === "checkbox") {
    const p = e.target.nextElementSibling;
    p.classList.toggle("completed");
  } 
})

