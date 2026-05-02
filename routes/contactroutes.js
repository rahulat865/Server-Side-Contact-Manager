const express = require('express');
const router = express.Router();
const {getContacts , createContacts , getContact , UpdateContact , deleteContact} = require("../controller/contactController");

router.get("/", getContacts);
router.post("/", createContacts);
router.get("/:id", getContact);
router.put("/:id", UpdateContact);
router.delete("/:id", deleteContact);

module.exports = router;