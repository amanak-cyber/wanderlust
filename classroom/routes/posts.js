const express = require ("express");
const router = express.Router();
 




router.get("/posts", (req,res) => {
    res.send("get for posts");
});

//show  
router.get("/posts/:id", (req,res) => {
    res.send("get for posts id");
});

//post 
router.post("/posts", (req,res) => {
    res.send("post for posts");
});

//delete 
router.delete("/posts/:id", (req,res) => {
    res.send("delete for posts");
});

module.exports = router;