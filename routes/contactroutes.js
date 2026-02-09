const express = require('express');
const router = express.Router();
const {getContacts , createContacts , getContact , UpdateContact , deleteContact} = require("../controller/contactController");

router.route("/").get(getContacts);

router.route("/:id").post(createContacts);

router.route("/").get(getContact);

router.route("/:id").put(UpdateContact);

router.route("/:id").delete(deleteContact);

module.exports = router;