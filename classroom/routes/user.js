const express = require ("express");
const router = express.Router();
 


router.get("/users", (req,res) => {
    res.send("get for users");
});

//show  
router.get("/users/:id", (req,res) => {
    res.send("get for users id");
});

//post 
router.post("/users", (req,res) => {
    res.send("post for users");
});

//delete 
router.delete("/users/:id", (req,res) => {
    res.send("delete for users");
});


module.exports = router;