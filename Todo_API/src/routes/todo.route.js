const express=require("express");
const router=express.Router();
const todo_controller=require('../controllers/todos.controller');
const fs=require('fs');


const filePath="./src/data/todo.json";
function readData(){
    let data=fs.readFileSync(filePath);
    return (data)?JSON.parse(data):[];
}
function savData(data){
    fs.writeFileSync(filePath,JSON.stringify(data));
}

// // //root endpoint
// // router.get('/', (req, res) => res.send('Hello World!'))
// // //student endpoint
// // router.get('/student', (req, res) => res.json({
// //     name :"ansh raythatha",
// //     city:"rajkot"
// // }))
// // //to add data
// // router.post('/',(req,res) => {res.send('Hiii')})

//GET POST PUT DELETE PATCH OPTIONS HEADER CUSTOM



//featch all todos
router.get("/",todo_controller.getAll);
//featch todo id
router.get("/:id", todo_controller.getByid);
// // //add todo
router.post("/",todo_controller.addTodo);
router.put("/:id", (req, res) => {
    let todos =readData();
    const id = req.params.id;
  const ind = todos.findIndex((todo) => todo.id == id);
    if(ind===-1){ return res.status(404).json({
        message: `No such data with id : ${id}`,
      })}
      todos[ind].title=req.body.title;
      savData(todos);
      res.json({
        message: "Data Updated succesfully with id:"+id,
        data: todos,
      });
})
//delete todo with id
router.delete("/:id",todo_controller.deleteTodo);

router.get("/status/:id", (req, res) => {
    let todos =readData();
    const id = req.params.id;
  const ind = todos.findIndex((todo) => todo.id == id);
    if(ind===-1){ return res.status(404).json({
        message: `No such data with id : ${id}`,
      })}
      todos[ind].isCompleted=!todos[ind].isCompleted;
      savData(todos);
      res.json({
        message: "Status Updated succesfully with id:"+id,
        data: todos,
      });
})
module.exports=router;