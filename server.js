const express=require('express');

const app=express();

const employee_route = require('./routes/employee_route');

const students = require('./students');

const student_route = require('./routes/student_route');

const employee = require('./employee');

app.get('/',(req,res)=>{
    res.send("hello akash");
});

app.use('/students',student_route);

app.use('/employee',employee_route);

app.listen(3000,()=>{
    console.log("server is running");
})