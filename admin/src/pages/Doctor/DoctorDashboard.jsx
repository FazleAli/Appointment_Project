import React, { useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";

const DoctorDashboard = () => {

    const {
        dToken,
        appointments,
        getAppointments
    } = useContext(DoctorContext);

    const {
        calculateAge,
        slotDateFormat,
        currency
    } = useContext(AppContext);


    useEffect(() => {

        if (dToken) {
            getAppointments();
        }

    }, [dToken]);


    const completedAppointments =
        appointments.filter(
            item => item.isCompleted
        );

    const cancelledAppointments =
        appointments.filter(
            item => item.cancelled
        );

    const pendingAppointments =
        appointments.filter(
            item =>
                !item.isCompleted &&
                !item.cancelled
        );


    const today = new Date();

    const todayDate =
        `${today.getDate()}_${today.getMonth() + 1}_${today.getFullYear()}`;


    const todayAppointments =
        appointments.filter(
            item => item.slotDate === todayDate
        );


    return (

        <div className="w-full m-5">

            <p className="text-2xl font-medium mb-6">
                Doctor Dashboard
            </p>


            {/* CARDS */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">


                {/* TOTAL */}

                <div className="bg-white border border-gray-200 rounded p-5">

                    <p className="text-gray-500 text-sm">
                        Total Appointments
                    </p>

                    <p className="text-2xl font-semibold mt-2">
                        {appointments.length}
                    </p>

                </div>


                {/* COMPLETED */}

                <div className="bg-white border border-gray-200 rounded p-5">

                    <p className="text-gray-500 text-sm">
                        Completed
                    </p>

                    <p className="text-2xl font-semibold text-green-500 mt-2">
                        {completedAppointments.length}
                    </p>

                </div>


                {/* CANCELLED */}

                <div className="bg-white border border-gray-200 rounded p-5">

                    <p className="text-gray-500 text-sm">
                        Cancelled
                    </p>

                    <p className="text-2xl font-semibold text-red-500 mt-2">
                        {cancelledAppointments.length}
                    </p>

                </div>


                {/* PENDING */}

                <div className="bg-white border border-gray-200 rounded p-5">

                    <p className="text-gray-500 text-sm">
                        Pending
                    </p>

                    <p className="text-2xl font-semibold text-blue-500 mt-2">
                        {pendingAppointments.length}
                    </p>

                </div>

            </div>


            {/* TODAY */}

            <div className="mt-8">

                <p className="text-lg font-medium mb-3">
                    Today's Appointments
                </p>


                <div className="bg-white border border-gray-200 rounded">

                    {
                        todayAppointments.length === 0
                            ? (
                                <p className="text-gray-500 p-6">
                                    No appointments for today
                                </p>
                            )
                            : (

                                todayAppointments.map(
                                    (item, index) => (

                                        <div
                                            key={item._id}
                                            className="flex items-center justify-between gap-4 p-4 border-b border-gray-200"
                                        >

                                            <div className="flex items-center gap-3">

                                                <img
                                                    className="w-10 h-10 rounded-full"
                                                    src={item.userData?.image}
                                                    alt=""
                                                />

                                                <div>

                                                    <p className="font-medium text-gray-700">
                                                        {item.userData?.name}
                                                    </p>

                                                    <p className="text-sm text-gray-500">
                                                        Age: {
                                                            calculateAge(
                                                                item.userData?.dob
                                                            )
                                                        }
                                                    </p>

                                                </div>

                                            </div>


                                            <div className="text-sm text-gray-500">

                                                <p>
                                                    {item.slotTime}
                                                </p>

                                                <p>
                                                    {currency}
                                                    {item.amount}
                                                </p>

                                            </div>


                                            <div>

                                                {
                                                    item.cancelled
                                                        ? (
                                                            <p className="text-red-400 text-xs">
                                                                Cancelled
                                                            </p>
                                                        )
                                                        : item.isCompleted
                                                            ? (
                                                                <p className="text-green-500 text-xs">
                                                                    Completed
                                                                </p>
                                                            )
                                                            : (
                                                                <p className="text-blue-500 text-xs">
                                                                    Pending
                                                                </p>
                                                            )
                                                }

                                            </div>

                                        </div>

                                    )
                                )

                            )
                    }

                </div>

            </div>

        </div>
    );
};

export default DoctorDashboard;