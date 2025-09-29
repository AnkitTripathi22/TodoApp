const express = require('express');
const router = express.Router();

// import the controller
const { addTodo } = require('../controllers/addTodo');
const { getTodos } = require('../controllers/getTodos');

//define the API route
router.post('/todos', addTodo);
router.get('/todos', getTodos);

module.exports = router;