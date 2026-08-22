import express from "express";

import {
    appointmentComplete,
    appointmentCancel,
    appointmentsDoctor,
    doctorList,
    doctorLogin,
    getDoctorProfile,
    updateDoctorProfile
} from "../controllers/doctorController.js";

import authDoctor from "../middlewares/authDoctor.js";

const doctorRouter = express.Router();


doctorRouter.get(
    "/list",
    doctorList
);


doctorRouter.post(
    "/login",
    doctorLogin
);


doctorRouter.get(
    "/appointments",
    authDoctor,
    appointmentsDoctor
);


doctorRouter.post(
    "/complete-appointment",
    authDoctor,
    appointmentComplete
);


doctorRouter.post(
    "/cancel-appointment",
    authDoctor,
    appointmentCancel
);


/* PROFILE */

doctorRouter.get(
    "/profile",
    authDoctor,
    getDoctorProfile
);


doctorRouter.put(
    "/update-profile",
    authDoctor,
    updateDoctorProfile
);


export default doctorRouter;