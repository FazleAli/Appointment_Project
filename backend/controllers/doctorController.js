import doctorModel from "../models/doctorModels.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import appointmentModel from "../models/appointmentModel.js";

const changeAvailability = async (req, res) => {
    try {

        const { docId } = req.body;

        const docData = await doctorModel.findById(docId);

        await doctorModel.findByIdAndUpdate(docId, {
            available: !docData.available,
        });

        res.json({
            success: true,
            message: "Availibility Changed"
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};


const doctorList = async (req, res) => {
    try {

        const doctors = await doctorModel
            .find({})
            .select(["-password", "-email"]);

        res.json({
            success: true,
            doctors
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};


const doctorLogin = async (req, res) => {

    try {

        const { email, password } = req.body;

        const doctor = await doctorModel.findOne({ email });

        if (!doctor) {
            return res.json({
                success: false,
                message: "Invalid Creadintial"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            doctor.password
        );

        if (isMatch) {

            const token = jwt.sign(
                {
                    id: doctor._id
                },
                process.env.JWT_SECRET
            );

            res.json({
                success: true,
                token
            });

        } else {

            res.json({
                success: false,
                message: "Invalid Creadintial"
            });
        }

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};


const appointmentsDoctor = async (req, res) => {

    try {

        const docId = req.docId;

        const appointments = await appointmentModel.find({
            docId
        });

        res.json({
            success: true,
            appointments
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};


const appointmentComplete = async (req, res) => {

    try {

        const { appointmentId } = req.body;

        const docId = req.docId;

        const appointmentData =
            await appointmentModel.findById(appointmentId);

        if (
            appointmentData &&
            appointmentData.docId.toString() === docId.toString()
        ) {

            await appointmentModel.findByIdAndUpdate(
                appointmentId,
                {
                    isCompleted: true
                }
            );

            return res.json({
                success: true,
                message: "Appointment Completed"
            });

        } else {

            return res.json({
                success: false,
                message: "Mark Failed"
            });
        }

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};


const appointmentCancel = async (req, res) => {

    try {

        const { appointmentId } = req.body;

        const docId = req.docId;

        const appointmentData =
            await appointmentModel.findById(appointmentId);

        if (
            appointmentData &&
            appointmentData.docId.toString() === docId.toString()
        ) {

            await appointmentModel.findByIdAndUpdate(
                appointmentId,
                {
                    cancelled: true
                }
            );

            return res.json({
                success: true,
                message: "Appointment Cancelled"
            });

        } else {

            return res.json({
                success: false,
                message: "Cancellation Failed"
            });
        }

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};


/* =========================
   DOCTOR PROFILE
========================= */

const getDoctorProfile = async (req, res) => {

    try {

        const docId = req.docId;

        const doctor = await doctorModel
            .findById(docId)
            .select("-password");

        if (!doctor) {
            return res.json({
                success: false,
                message: "Doctor not found"
            });
        }

        res.json({
            success: true,
            doctor
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};


const updateDoctorProfile = async (req, res) => {

    try {

        const docId = req.docId;

        const {
            name,
            email,
            speciality,
            degree,
            experience,
            about,
            fees,
            address
        } = req.body;

        const doctor = await doctorModel.findById(docId);

        if (!doctor) {
            return res.json({
                success: false,
                message: "Doctor not found"
            });
        }

        doctor.name = name;
        doctor.email = email;
        doctor.speciality = speciality;
        doctor.degree = degree;
        doctor.experience = experience;
        doctor.about = about;
        doctor.fees = fees;
        doctor.address = address;

        await doctor.save();

        res.json({
            success: true,
            message: "Profile Updated Successfully",
            doctor
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};


export {
    changeAvailability,
    doctorList,
    doctorLogin,
    appointmentsDoctor,
    appointmentComplete,
    appointmentCancel,
    getDoctorProfile,
    updateDoctorProfile
};