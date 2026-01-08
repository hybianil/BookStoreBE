const jobModel = require("../models/jobModel");

exports.addJobController = async (req, res) => {
  try {
    let {
      jobTitle,
      jobLocation,
      jobDescription,
      salary,
      experience,
      qualification,
      lastDate,
      publishedDate,
    } = req.body;

    if (
      jobTitle &&
      jobLocation &&
      jobDescription &&
      salary &&
      experience &&
      qualification &&
      lastDate &&
      publishedDate
    ) {
      let newJob = new jobModel({
        jobTitle,
        jobLocation,
        jobDescription,
        salary,
        experience,
        qualification,
        lastDate,
        publishedDate,
      });
        
      await newJob.save()

      res.status(201).json({message:'Succesfully Added',newJob})

    } else {
      res.status(400).json({ message: "please fill the fields" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in server" });
  }
};

exports.getAllJobs = async(req,res)=>{
    try {

        let AllJobs = await jobModel.find()
        res.status(200).json(AllJobs)
        
    } catch (error) {

        console.log(error)
        res.status(500).json({message:"something went wrong in the server"})
        
    }
}

exports.deleteJob = async(req,res)=>{
    try {
        
        let {id} = req.params

        let job = await jobModel.findByIdAndDelete({_id:id})
        res.status(200).json({message:"successfully deleted"})

    } catch (error) {
        console.log(error)
        res.status(500).json({message:"something went wrong in the server"})
        
    }
}
