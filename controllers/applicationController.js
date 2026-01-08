const applicationModel = require("../models/applicationModel");

exports.applyJobController = async (req, res) => {
  try {
    let { name, email, phoneNumber, quailification, jobRole, jobID } = req.body;
    let resume = req.file.filename;

    let newApplication = new applicationModel({
      name,
      email,
      phoneNumber,
      quailification,
      jobRole,
      jobID,
      resume
    });

    await newApplication.save();

    res.status(201).json({ message: "sucessfully Applied", newApplication });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wring in the server" });
  }
};

exports.getAllApplications = async(req,res)=>{
    try {
        
       let allApplications = await applicationModel.find()

       res.status(200).json({message:'Fetched Succefully',allApplications})

    } catch (error) {
        console.log(object)
        res.status(500).json({message:"Something went wrong in the server"})
        
    }
}