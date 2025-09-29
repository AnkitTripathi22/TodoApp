// import the model
const Todo = require('../models/Todo');

//define  the route handler

exports.getTodos = async (req, res) => {
    try{
        // fetch all todo items from the database
        const todos = await Todo.find({});

        // send a json response  with a success flag
        res.status(200).json(
            {
                success: true,
                data: todos,
                message: 'All todos fetched successfully'
            }
        );
    }

    catch (err){
        console.error(err);
        console.log(err);
        res.status(500).json(
            {
            success: false,
            data:"internal server error",
            message: err.message

            }
        )
    }
}