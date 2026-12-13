const userModel = require('../models/user.model');

const isValidRequestBody = body =>
    body !== null && typeof body === 'object' && !Array.isArray(body);

const sendError = (res, err) => {
    const status = err.name === 'ValidationError' || err.name === 'CastError'
        ? 400
        : 500;

    return res.status(status).json({
        message: err.message
    });
};

const createUser = async (req,res) => {
      try {

        
        if (!isValidRequestBody(req.body)) {
            return res.status(400).json({
                message: "Request body must be an object"
            });
        }

        const user = await userModel.create(req.body);
        res.status(201).json({
            message : "User Created Successfully",
            user : user
        })
      } catch(err){
        sendError(res, err);
      }
}

const getUsers = async (req, res) => {
    try {
        const users = await userModel.find();
        res.status(200).json({
            users : users
        })
    } catch(err){
        sendError(res, err);
    }
}

const getUser = async (req,res) => {
    try {
        const user = await userModel.findById(req.params.id);
        
        if(!user) {
            return res.status(404).json({
                message : "user not found"
            })
        }

        res.status(200).json({
            user : user
        })
    } catch(err) {
        sendError(res, err);
}}


const updateUser = async (req, res) => {
    try {
        if (!isValidRequestBody(req.body)) {
            return res.status(400).json({
                message: "Request body must be an object"
            });
        }

        const user = await userModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new : true,
                runValidators : true
            }
        )
        if (!user){
            return res.status(404).json({
                message : "user not found"
            })
        }

        res.status(200).json({
            message : "user updated",
            user : user
        })
    } catch(err){
        sendError(res, err);
    }
}

const deleteUser = async (req, res) => {
    try {
        const user = await userModel.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "user not found"
            });
        }

        res.status(200).json({
            message: "user deleted",
            data: user
        });

    } catch(err) {
        sendError(res, err);
    }
};

module.exports = {
    createUser, getUsers, getUser, updateUser, deleteUser
};


