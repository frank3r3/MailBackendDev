const mailModel = require("../Model/mailModel");

const GetAllmail = async(request,response) =>{
    try {
        const result = await mailModel.find().sort({createdAt:-1}).populate("sender","-password").populate("receiver","-password");
    response.status(200).json(result); 
    } catch (error) {
       response.status(500).json({
        message:"failed to fetch mails",
       }); 
    }
};


const GetSinglemail = async(request,response) =>{
    const {id} = request.params
    try {
        const result = await mailModel.findById(id).populate("sender","-password").populate("receiver","-password");
    if(!result){
        return response.status(404).json({
            message: `mail ID ${id} not found`
        });
    }else {
        response.status(200).json(result)
    }
     } catch (error) {
       response.status(500).json({
        message:"failed to fetch email",
       }); 
    }
};


const updateSinglemail = async(request,response) =>{
    const {id} = request.params
    const {receiver, sender, subject, content,} = request.body;
    try {
        const result = await mailModel.findById(id)
    if(!result){
        return response.status(404).json({
            message: `mail ID ${id} not found`
        })
    }else {
        result.receiver = receiver || result.receiver;
        result.sender = sender || result.sender;
        result.subject = subject || result.subject;
        result.content = content || result.content;
        
        await result.save();
        response.status(200).json(result)
    }
     } catch (error) {
       response.status(500).json({
        message:"failed to update mail",
       }); 
    }
};



const DeleteSinglemail = async(request,response) =>{
    const {id} = request.params
    try {
        const result = await mailModel.findByIdAndDelete(id);
    if(!result){
        return response.status(404).json({
            message: `mail ID ${id} not found`
        });
    }else {
        response.status(200).json({
        message:"mail deleted successfully",
       });
    }
     } catch (error) {
       response.status(500).json({
        message:"Failed to delete mail",
       }); 
    }
};



const createmail = async (request,response) =>{
    const {receiver, sender, subject, content,} =request.body
    try {

        // to check if task already exist in our database under task collection
        const projectExist = await mailModel.findOne({sender, receiver,subject});
        if (projectExist) {
            response.status(409).json({
                message: "mail with this subject already exist"
            })
            };

   /// to create a new task
     const createNewMail = await mailModel.create({
            receiver, sender, subject, content,
            });
  // we are saving every information that is in the req.body to the database
     const mailResult = await createNewMail.save();

// this is where i return the data that is successful
    // response.status(200).json(taskResult); 

    // or this way
    response.status(200).json({
        _id: mailResult._id,
        receiver: mailResult.receiver,
        sender: mailResult.sender,
        subject: mailResult.subject,
        content: mailResult.content,    
    }); 
    } catch (error) {
       response.status(500).json({
        message:"failed to send mail"
       }); 
    }
};

const updatemail =(request,response) =>{
    try {
    response.status(200).json({ message:"Let me update" }) 
    } catch (error) {
       response.status(500).json({
        message:"failed to update mail"
       }); 
    }
};
const deletemail =(request,response) =>{
    try {
    response.status(200).json({ message:"I want to delete" }) 
    } catch (error) {
       response.status(500).json({
        message:"failed to delete mail"
       }); 
    }
};
module.exports = {GetAllmail, createmail,updatemail,deletemail,GetSinglemail,updateSinglemail,DeleteSinglemail, };