import validator from "validator"
import bcrypt, { hash } from "bcrypt"
import { v2 as cloudinary } from "cloudinary"
import doctorModel from "../models/doctorModels.js"
import jwt from "jsonwebtoken"
import appointmentModel from "../models/appointmentModel.js"
import userModel from "../models/userModels.js"


// API for adding doctor
const addDoctor = async (req,res)=>{
    try {

        const {name,email,password,speciality,degree,experience,about,fees,address} = req.body
        const imageFile = req.file
        
        // checking all data of doctor
        if (!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address) {
            return res.json({success:false, message:"Missing Details"})
        }

        // valdating email formate
        if (!validator.isEmail(email)) {
            return res.json({success:false, message:"Please enter a valid email"})
        }

        // /validation password
        if (password.length < 8) {
            return res.json({success:false, message:"Please enter a strong password"})
        }

        // hashing doctor password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        // upload image to cloudinary
        const imageUpload = await cloudinary.uploader.upload(imageFile.path)
        console.log("CLOUDINARY RESULT:", imageUpload);
        const imageURL = imageUpload.secure_url
        

        const doctorData = {
            name,
            email,
            image:imageURL,
            password:hashedPassword,
            speciality,
            degree,
            experience,
            about,
            fees,
            address:JSON.parse(address),
            date:Date.now()
        }

        const newDoctor = new doctorModel(doctorData)
        await newDoctor.save()

        res.json({success:true, message:"Doctor Added"})
        

    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}


// API for admin login
const adminLogin = async(req,res)=>{
    try {
        
        const {email,password} = req.body

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(email+password,process.env.JWT_SECRET)
            return res.json({success:true, token})
        }else{
           return res.json({success:false, message: "Invalid email or password"})
        }
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}

// api to get all doctors list for admin panel
const allDoctors = async (req,res)=>{
    try {
        
        const doctors = await doctorModel.find({}).select("-password")
        res.json({success:true, doctors})

    } catch (error) {
         console.log(error);
        res.json({success:false, message:error.message})
    }
}

const appointmentAdmin = async (req,res)=>{

    try {
        
        const appointments = await appointmentModel.find({})
        res.json({success:true, appointments})

    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}


const appointmentCancel = async (req, res) => {
  try {

    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);

    await appointmentModel.findByIdAndUpdate(appointmentId, {
      cancelled: true,
    });

    const { docId, slotDate, slotTime } = appointmentData;

    const doctorData = await doctorModel.findById(docId);

    let slots_booked = doctorData.slots_booked;

    slots_booked[slotDate] = slots_booked[slotDate].filter(
      (e) => e !== slotTime,
    );

    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    res.json({
      success: true,
      message: "Appointment Cancelled",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

const adminDashboard = async(req,res)=>{

    try {
        
        const doctors = await doctorModel.find({})
        const users = await userModel.find({})
        const appointments = await appointmentModel.find({})

        const dashData = {
            doctors: doctors.length,
            appointments: appointments.length,
            patients: users.length,
            latestAppointments: appointments.reverse().slice(0,5)
        }
        res.json({success:true,dashData})

    } catch (error) {
        res.json({
      success: false,
      message: error.message,
    });
    }
}

export {addDoctor, adminLogin, allDoctors, appointmentAdmin, appointmentCancel, adminDashboard}