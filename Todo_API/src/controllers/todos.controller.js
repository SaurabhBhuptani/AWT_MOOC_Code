const todos_service=require('../services/todo.services');
const getAll= (req, res) => {
    let todos = todos_service.fetchAll();
    res.json({
        message: "Todos fetched succesfully",
        data: todos,
    });
// res.send("Get all todos");
}
const getByid=(req, res) => {
    
  const id = req.params.id;
  let todos=todos_service.featchByid(id);
    return(typeof(todos)==="string")? res.status(404).json({
        message: `No such data with id : ${id}`,
      })
    : res.json({
        message: "Todo fetched succesfully",
        id:todos,
      });
}
const addTodo= (req, res) => {
    
  const title = req.body.title;
  let newTodo = todos_service.addTodo(title);
  res.json({
    
    message: "Data added succesfully",
    data: newTodo,
  });
}
const deleteTodo=(req, res) => {
    
    const id = req.params.id;
    let deletedData=todos_service.delToDo(id);
    (typeof(deletedData==="string"))?res.status(404).json({
        message: "Not found Data with id: "+id
    }):
    res.status(201).json({
        message: "data deleted with id: " + id
    });
}
module.exports={
    getAll,
    getByid,
    addTodo,
    deleteTodo
}//create tables for following student,course,subject,device
//1 student student can enroll one course
//1 course to many student
//one student can enroll in multiple subjects
//one student is associated with one device and vise versa
//datastruct for group chat