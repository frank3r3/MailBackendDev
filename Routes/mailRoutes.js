const express = require("express");
const { createmail, updatemail, deletemail, GetSinglemail, updateSinglemail, DeleteSinglemail, GetAllmail } = require("../controllers/mailController");

const router =  express.Router();
router.get("/get", GetAllmail);

router.get("/:id", GetSinglemail);

router.put("/:id", updateSinglemail);

router.delete("/:id", DeleteSinglemail);



router.post("/", createmail );

// router.put("/",updateTask);

// router.delete("/",deleteTask);
module.exports = router;
// export default router