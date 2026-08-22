import React, {
    useContext,
    useEffect,
    useState
} from "react";

import { DoctorContext } from "../../context/DoctorContext";


const DoctorProfile = () => {

    const {
        dToken,
        doctorData,
        getDoctorProfile,
        updateDoctorProfile
    } = useContext(DoctorContext);


    const [isEdit, setIsEdit] = useState(false);


    const [formData, setFormData] = useState({
        name: "",
        email: "",
        speciality: "",
        degree: "",
        experience: "",
        about: "",
        fees: "",
        address: {
            line1: "",
            line2: ""
        }
    });


    useEffect(() => {

        if (dToken) {
            getDoctorProfile();
        }

    }, [dToken]);


    useEffect(() => {

        if (doctorData) {

            setFormData({

                name: doctorData.name || "",

                email: doctorData.email || "",

                speciality:
                    doctorData.speciality || "",

                degree:
                    doctorData.degree || "",

                experience:
                    doctorData.experience || "",

                about:
                    doctorData.about || "",

                fees:
                    doctorData.fees || "",

                address: {

                    line1:
                        doctorData.address?.line1 || "",

                    line2:
                        doctorData.address?.line2 || ""
                }

            });

        }

    }, [doctorData]);


    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData(prev => ({

            ...prev,

            [name]: value

        }));

    };


    const handleAddressChange = (e) => {

        const { name, value } = e.target;

        setFormData(prev => ({

            ...prev,

            address: {

                ...prev.address,

                [name]: value

            }

        }));

    };


    const handleSave = async () => {

        const success =
            await updateDoctorProfile(formData);

        if (success) {

            setIsEdit(false);

        }

    };


    if (!doctorData) {

        return (
            <div className="w-full m-5">
                <p className="text-gray-500">
                    Loading profile...
                </p>
            </div>
        );

    }


    return (

        <div className="w-full max-w-4xl m-5">

            <p className="text-2xl font-medium mb-6">
                Doctor Profile
            </p>


            <div className="bg-white border border-gray-200 rounded-lg p-6">


                {/* IMAGE */}

                <div className="flex items-center gap-5 mb-6">

                    <img
                        className="w-28 h-28 rounded-lg object-cover"
                        src={doctorData.image}
                        alt=""
                    />

                    <div>

                        <p className="text-xl font-medium text-gray-700">
                            {doctorData.name}
                        </p>

                        <p className="text-gray-500">
                            {doctorData.speciality}
                        </p>

                    </div>

                </div>


                {/* FORM */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">


                    {/* NAME */}

                    <div>

                        <p className="text-sm text-gray-600 mb-1">
                            Name
                        </p>

                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            disabled={!isEdit}
                            className="w-full border border-gray-300 rounded px-3 py-2 outline-none disabled:bg-gray-100"
                        />

                    </div>


                    {/* EMAIL */}

                    <div>

                        <p className="text-sm text-gray-600 mb-1">
                            Email
                        </p>

                        <input
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            disabled={!isEdit}
                            className="w-full border border-gray-300 rounded px-3 py-2 outline-none disabled:bg-gray-100"
                        />

                    </div>


                    {/* SPECIALITY */}

                    <div>

                        <p className="text-sm text-gray-600 mb-1">
                            Speciality
                        </p>

                        <input
                            name="speciality"
                            value={formData.speciality}
                            onChange={handleChange}
                            disabled={!isEdit}
                            className="w-full border border-gray-300 rounded px-3 py-2 outline-none disabled:bg-gray-100"
                        />

                    </div>


                    {/* DEGREE */}

                    <div>

                        <p className="text-sm text-gray-600 mb-1">
                            Degree
                        </p>

                        <input
                            name="degree"
                            value={formData.degree}
                            onChange={handleChange}
                            disabled={!isEdit}
                            className="w-full border border-gray-300 rounded px-3 py-2 outline-none disabled:bg-gray-100"
                        />

                    </div>


                    {/* EXPERIENCE */}

                    <div>

                        <p className="text-sm text-gray-600 mb-1">
                            Experience
                        </p>

                        <input
                            name="experience"
                            value={formData.experience}
                            onChange={handleChange}
                            disabled={!isEdit}
                            className="w-full border border-gray-300 rounded px-3 py-2 outline-none disabled:bg-gray-100"
                        />

                    </div>


                    {/* FEES */}

                    <div>

                        <p className="text-sm text-gray-600 mb-1">
                            Fees
                        </p>

                        <input
                            name="fees"
                            type="number"
                            value={formData.fees}
                            onChange={handleChange}
                            disabled={!isEdit}
                            className="w-full border border-gray-300 rounded px-3 py-2 outline-none disabled:bg-gray-100"
                        />

                    </div>


                    {/* ADDRESS LINE 1 */}

                    <div>

                        <p className="text-sm text-gray-600 mb-1">
                            Address Line 1
                        </p>

                        <input
                            name="line1"
                            value={formData.address.line1}
                            onChange={handleAddressChange}
                            disabled={!isEdit}
                            className="w-full border border-gray-300 rounded px-3 py-2 outline-none disabled:bg-gray-100"
                        />

                    </div>


                    {/* ADDRESS LINE 2 */}

                    <div>

                        <p className="text-sm text-gray-600 mb-1">
                            Address Line 2
                        </p>

                        <input
                            name="line2"
                            value={formData.address.line2}
                            onChange={handleAddressChange}
                            disabled={!isEdit}
                            className="w-full border border-gray-300 rounded px-3 py-2 outline-none disabled:bg-gray-100"
                        />

                    </div>

                </div>


                {/* ABOUT */}

                <div className="mt-5">

                    <p className="text-sm text-gray-600 mb-1">
                        About
                    </p>

                    <textarea
                        name="about"
                        value={formData.about}
                        onChange={handleChange}
                        disabled={!isEdit}
                        rows="5"
                        className="w-full border border-gray-300 rounded px-3 py-2 outline-none disabled:bg-gray-100"
                    />

                </div>


                {/* BUTTON */}

                <div className="mt-6">

                    {
                        isEdit
                            ? (

                                <div className="flex gap-3">

                                    <button
                                        onClick={handleSave}
                                        className="bg-primary text-white px-6 py-2 rounded-full"
                                    >
                                        Save
                                    </button>

                                    <button
                                        onClick={() => setIsEdit(false)}
                                        className="border border-gray-300 px-6 py-2 rounded-full"
                                    >
                                        Cancel
                                    </button>

                                </div>

                            )
                            : (

                                <button
                                    onClick={() => setIsEdit(true)}
                                    className="border border-primary text-primary px-6 py-2 rounded-full"
                                >
                                    Edit Profile
                                </button>

                            )
                    }

                </div>

            </div>

        </div>
    );
};

export default DoctorProfile;