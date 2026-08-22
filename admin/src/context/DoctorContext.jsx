import { useState } from "react";
import { createContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const DoctorContext = createContext();

const DoctorContextProvider = (props) => {

    const backendURL =
        import.meta.env.VITE_BACKEND_URL;

    const [dToken, setDToken] = useState(
        localStorage.getItem("dToken")
            ? localStorage.getItem("dToken")
            : ""
    );

    const [appointments, setAppointments] = useState([]);

    const [doctorData, setDoctorData] = useState(null);


    /* =========================
       GET APPOINTMENTS
    ========================= */

    const getAppointments = async () => {

        try {

            const { data } = await axios.get(
                backendURL + "/api/doctor/appointments",
                {
                    headers: {
                        dToken
                    }
                }
            );

            if (data.success) {

                setAppointments(data.appointments);

                console.log(data.appointments);

            } else {

                toast.error(data.message);
            }

        } catch (error) {

            console.log(error);

            toast.error(error.message);
        }
    };


    /* =========================
       COMPLETE APPOINTMENT
    ========================= */

    const completeAppointment = async (appointmentId) => {

        try {

            const { data } = await axios.post(
                backendURL + "/api/doctor/complete-appointment",
                {
                    appointmentId
                },
                {
                    headers: {
                        dToken
                    }
                }
            );

            if (data.success) {

                toast.success(data.message);

                getAppointments();

            } else {

                toast.error(data.message);
            }

        } catch (error) {

            console.log(error);

            toast.error(error.message);
        }
    };


    /* =========================
       CANCEL APPOINTMENT
    ========================= */

    const cancelAppointment = async (appointmentId) => {

        try {

            const { data } = await axios.post(
                backendURL + "/api/doctor/cancel-appointment",
                {
                    appointmentId
                },
                {
                    headers: {
                        dToken
                    }
                }
            );

            if (data.success) {

                toast.success(data.message);

                getAppointments();

            } else {

                toast.error(data.message);
            }

        } catch (error) {

            console.log(error);

            toast.error(error.message);
        }
    };


    /* =========================
       GET DOCTOR PROFILE
    ========================= */

    const getDoctorProfile = async () => {

        try {

            const { data } = await axios.get(
                backendURL + "/api/doctor/profile",
                {
                    headers: {
                        dToken
                    }
                }
            );

            if (data.success) {

                setDoctorData(data.doctor);

            } else {

                toast.error(data.message);
            }

        } catch (error) {

            console.log(error);

            toast.error(error.message);
        }
    };


    /* =========================
       UPDATE DOCTOR PROFILE
    ========================= */

    const updateDoctorProfile = async (profileData) => {

        try {

            const { data } = await axios.put(
                backendURL + "/api/doctor/update-profile",
                profileData,
                {
                    headers: {
                        dToken
                    }
                }
            );

            if (data.success) {

                toast.success(data.message);

                setDoctorData(data.doctor);

                return true;

            } else {

                toast.error(data.message);

                return false;
            }

        } catch (error) {

            console.log(error);

            toast.error(error.message);

            return false;
        }
    };


    const value = {

        dToken,
        setDToken,

        backendURL,

        appointments,
        setAppointments,

        getAppointments,

        completeAppointment,

        cancelAppointment,

        doctorData,
        setDoctorData,

        getDoctorProfile,
        updateDoctorProfile
    };


    return (
        <DoctorContext.Provider value={value}>
            {props.children}
        </DoctorContext.Provider>
    );
};

export default DoctorContextProvider;