// @desc get all contacts
// @route GET /api/contacts
// @access public

const getContacts = (req,res) =>{
    res.status(200).json({message: "Get all contacts"});
};

// @desc Create New contacts
// @route POST /api/contacts
// @access public

const createContacts = (req,res) =>{
    console.log("The request body is ", req.body);
    res.status(201).json({message: `Create Contact `});
};


// @desc Get contacts
// @route GET /api/contacts
// @access public

const getContact= (req,res) =>{
    res.status(201).json({message: `Create Contact for ${req.params.id}`});
};

// @desc update contacts
// @route PUT /api/contacts
// @access public

const UpdateContact= (req,res) =>{
    res.status(201).json({message: `Create Contact for ${req.params.id}`});
};

// @desc Delete contacts
// @route Delete /api/contacts/:id
// @access public

const deleteContact= (req,res) =>{
    res.status(200).json({message: `Delete Contact for ${req.params.id}`});
}

module.exports = {getContacts , createContacts , getContact , UpdateContact , deleteContact};

