import userModel from "./user.modal.js";

import httpError from "../../shared/middleware/httpError.js";

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      throw new httpError("all fields are require", 400);
    }

    const user = new userModel({
      name,
      email,
      password,
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: "user registered successfully",
      data: user,
    });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};

const getAllUser = async (req, res, next) => {
  try {
    const users = await userModel.find({});

    if (users.length === 0) {
      return next(new httpError("no user list found", 404));
    }

    res.status(200).json({
      success: true,
      message: "user list fetched",
      total: users.length,
      users,
    });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};


export default { registerUser,getAllUser};
