const express = require("express");
const { Registerusers, Login, updateSingleusers, DeleteSingleusers, GetAllusers, GetSingleusers } = require("../controllers/usersController");

const router =  express.Router();




router.post("/register", Registerusers );
router.get("/get", GetAllusers);
router.post("/login", Login);
router.get("/dashboard/:id", GetSingleusers);
router.put("/update/:id", updateSingleusers);
router.delete("/delete/:id", DeleteSingleusers);


// router.put("/",updateTask);

// router.delete("/",deleteTask);
module.exports = router;
// export default router