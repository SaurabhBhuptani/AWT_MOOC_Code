const fs=require('fs');


const filePath="./src/data/todo.json";
function readData(){
    let data=fs.readFileSync(filePath);
    return (data)?JSON.parse(data):[];
}
function savData(data){
    fs.writeFileSync(filePath,JSON.stringify(data));
}
//featch all records
const fetchAll=()=>{
    let todos =readData();
    return todos;
}
//featch by id
const featchByid=(id)=>{
    let todos =readData();
  
    const ind = todos.findIndex((todo) => todo.id == id);

    return (ind === -1)?"No such Data":ind;
}
const addTodo=(title)=>{
    let todos =readData();
  const newTodo = {
    id: Date.now(),
    title: title,
    isCompleted: false,
  };
  todos.push(newTodo);
  savData(todos);
  return todos;
}
const delToDo=(id)=>{
    let todos =readData();
    const ind = todos.findIndex((todo) => todo.id == id)
    if (ind == -1) {
        return "No such found"
    }
    todos = todos.filter((todo) => todo.id != id)
    savData(todos);
    return todos;
}
module.exports={
    fetchAll,
    addTodo,
    featchByid,
    delToDo
}