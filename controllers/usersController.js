const usersModel = require("../Model/usersModel");
const bcrypt = require("bcryptjs");

const Registerusers = async (request,response) =>{
    const {firstName,lastName,email,password} =request.body
    try {

        // to check if task already exist in our database under task collection
        const UserExist = await usersModel.findOne({email,});
        if (UserExist) {
            response.status(405).json({
                message: "Email already Assigned to a User"
            })
            };

   /// to create a new task
     const createNewUser = await usersModel.create({
           firstName,lastName,email,password, 
            });
  // we are saving every information that is in the req.body to the database
     const UserResult = await createNewUser.save();

// this is where i return the data that is successful
    // response.status(200).json(taskResult); 

    // or this way
    response.status(200).json({
        "message": "User registered successfully",
      user: {  _id: UserResult._id,
        firstName: UserResult.firstName,
        lastName: UserResult.lastName,
        email: UserResult.email,
        password: UserResult.password
      },
        
        
    }); 
    } catch (error) {
       response.status(404).json({
        message:"failed to send data"
       }); 
    }
};



const GetAllusers = async(request,response) =>{
    try {
        const result = await usersModel.find().sort({createdAt:-1});
    response.status(200).json(result); 
    } catch (error) {
       response.status(404).json({
        message:"failed to fetch data",
       }); 
    }
};



const Login = async (request, response) => {
  const {email,password } = request.body;
  try {
    const CheckUser = await usersModel.findOne({email});
    if (!CheckUser) {
      return response.status(404).json({ message: "User not found" });
    }

    const validatePassword = await bcrypt.compare(password, CheckUser.password);
    // if (!validatePassword) {
    //   return response.status(401).json({ message: "Invalid password" });
    // }
    if (!validatePassword){
       return response.status(401).json({ message: "Invalid password" });
    } 
    // Send user data (excluding password)
   return response.status(200).json({
      message: "Login successful",
      user: {
        _id: CheckUser._id,
        firstName: CheckUser.firstName,
        lastName: CheckUser.lastName,
        email: CheckUser.email,
         },
    });

  } catch (error) {
    console.error(error);
    return response.status(500).json({ message: "Server error" });
  }
};


const GetSingleusers = async(request,response) =>{
    const {id} = request.params
    try {
        const result = await usersModel.findById(id)
    if(!result){
        return response.status(407).json({
            message: `User ${id} not found`
        });
    }else {
        response.status(200).json(result)
    }
     } catch (error) {
       response.status(404).json({
        message:"failed to fetch data",
       }); 
    }
};


const updateSingleusers = async(request,response) =>{
    const {id} = request.params
    const {firstName, lastName, email, password,status} = request.body;
    try {
        const result = await usersModel.findById(id)
    if(!result){
        return response.status(407).json({
            message: `User ${id} not found`
        })
    }else {
        result.firstName = firstName || result.firstName;
        result.lastName = lastName || result.lastName;
        result.email = email || result.email;
        result.password = password || result.password;
        result.status = status || result.status;
        await result.save();
        response.status(200).json(result)
    }
     } catch (error) {
       response.status(404).json({
        message:"failed to fetch data",
       }); 
    }
};

const DeleteSingleusers = async(request,response) =>{
    const {id} = request.params
    try {
        const result = await usersModel.findByIdAndDelete(id);
    if(!result){
        return response.status(404).json({
            message: `User ${id} not found`
        });
    }else {
        response.status(200).json({
        message:"Account deleted successfully",
       });
    }
     } catch (error) {
       response.status(500).json({
        message:"Internal Server Error",
       }); 
    }
};
module.exports = { Registerusers, GetAllusers, Login, GetSingleusers, updateSingleusers, DeleteSingleusers};
