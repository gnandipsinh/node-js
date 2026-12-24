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


  const getById = async(req,res,next)=>{

        try {

            const {id} = req.params;

            const ById = await User.findById(id)

            if(!ById){

                return next (new httpError("id not found",404))

            }

            res.status(201).json({message:"id found ",success:true,ById})
            
        } catch (error) {
            return next(new httpError(error.message))
        }

    }

    const UpdateUser = async(req,res,next)=>{

        try {

            const {id} = req.params

            const UserUpdate = await User.findByIdAndUpdate(id);

            if(!UserUpdate){

      return next(new httpError("user not found with this id", 404));
            }

            const update = Object.keys(req.body);

            const allowFields = ["name","email"];

            const isValidUpdates = update.every((u)=>{
                return allowFields.includes((u))
            })

            if(!isValidUpdates){
                return next(new httpError("only allowed field can be update", 400))
            }

            update.forEach((u)=>
            UserUpdate[u] = req.body[u])

            await UserUpdate.save();

             res.status(200).json({
      success: true,
      message: "user updated successfully",
      UserRegister,
    });
            
        } catch (error) {
               return next(new httpError(error.message, 500));
 
        }

    }

    const deleteUser = async(req,res,next)=>{

        try {

            const {id}  = req.params;

            const UserDelete = await User.findByIdAndDelete(id);

            if(!UserDelete){

                return next(new httpError("only allowed field can be update", 400))

            }

             res
      .status(200)
      .json({ success: true, message: "user data deleted successfully" });
            
        } catch (error) {
           return next(new httpError(error.message, 500));

        }

    }



export default { registerUser,getAllUser,UpdateUser,deleteUser};
