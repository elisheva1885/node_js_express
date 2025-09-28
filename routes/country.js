const express =  require("express");
const router = express.Router()
router.get("/", async(req,res)=>{
    res.json({msg: "Express work 6666"})
})

module.exports = router;