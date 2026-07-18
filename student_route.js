const express = require('express');

const students = require('../students');

const router=express.Router();

router.use(express.json());

router.get('/',(req,res)=>{
    res.json(students);
});


router.post('/',(req,res)=>
{
    const newstudent =req.body;
    res.json(
        {
            message :"successful added",
            data : newstudent
        }
    );
});


router.put('/:id',(req,res)=>{
    const id = Number(req.params.id);
    const index = students.findIndex(student=>student.id===id);
    const x = req.body;
    if(index===-1){
        res.status(404).json({
            message : "student not found !"
        });
    }
    students[index]=x;
    res.status(200).json({
        message : "successful updated",
        students : students
    });
});


router.delete('/:id',(req,res)=>{
    const id =Number(req.params.id);
    const index =students.findIndex(s=>s.id===id);
    if(index===-1){
        res.status(404).json({
            message : "student not found !"
        });
    };
     students.splice(index,1);
    res.json({
        message : "student deleted",
        data : students  
     })
});


router.patch('/:id',(req,res)=>{
    const id = Number(req.params.id);
    const index = students.findIndex(s=>s.id===id);
    const detail = req.body;
    if(index===-1){
        res.status(404).json({
            message : "student not found"
        })
    }
    students[index]= {...students[index],...detail};
    res.status(200).json({
        message : "student successfully updated",
        data : students[index]
        });
    });

    
module.exports=router;