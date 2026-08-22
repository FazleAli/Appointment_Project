import React, { useState, useContext, useEffect } from 'react'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'

const MyProfile = () => {

  const {
    userData,
    setUserData,
    token,
    backendURL,
    loadUserProfileData
  } = useContext(AppContext)

  const [isEdit, setIsEdit] = useState(false)
  const [image, setImage] = useState(null)
  const [previewImage, setPreviewImage] = useState('')

  // Image select hone par preview
  useEffect(() => {

    if (image) {
      const objectUrl = URL.createObjectURL(image)
      setPreviewImage(objectUrl)

      return () => URL.revokeObjectURL(objectUrl)
    }

    setPreviewImage('')

  }, [image])


  const updateUserProfileData = async () => {

    try {

      const formData = new FormData()

      formData.append('name', userData.name || '')
      formData.append('phone', userData.phone || '')
      formData.append(
        'address',
        JSON.stringify(userData.address || {})
      )
      formData.append('gender', userData.gender || '')
      formData.append('dob', userData.dob || '')

      // New image selected hai tabhi send hogi
      if (image) {
        formData.append('image', image)
      }

      const { data } = await axios.post(
        backendURL + '/api/user/update-profile',
        formData,
        {
          headers: {
            token
          }
        }
      )

      if (data.success) {

        toast.success(data.message)

        // Latest user data reload
        await loadUserProfileData()

        // Edit mode close
        setIsEdit(false)

        // Selected image reset
        setImage(null)
        setPreviewImage('')

      } else {

        toast.error(data.message)

      }

    } catch (error) {

      console.log(error)

      toast.error(
        error.response?.data?.message || error.message
      )
    }
  }


  return userData && (

    <div className='max-w-lg flex flex-col gap-2 text-sm'>

      {/* Profile Image */}

      {
        isEdit ? (

          <label
            htmlFor='image'
            className='cursor-pointer inline-block'
          >

            <div className='relative inline-block'>

              <img
                className='w-36 rounded opacity-75'
                src={
                  previewImage
                    ? previewImage
                    : userData.image
                }
                alt='Profile'
              />

              {/* Upload icon only when new image is not selected */}

              {!image && (

                <img
                  className='w-10 absolute bottom-12 right-12'
                  src={assets.upload_icon}
                  alt='Upload'
                />

              )}

            </div>

            <input
              type='file'
              id='image'
              hidden
              accept='image/*'
              onChange={(e) => {

                const selectedImage = e.target.files[0]

                if (selectedImage) {
                  setImage(selectedImage)
                }

              }}
            />

          </label>

        ) : (

          <img
            className='w-36 rounded'
            src={userData.image}
            alt='Profile'
          />

        )
      }


      {/* Name */}

      {
        isEdit ? (

          <input
            className='bg-gray-50 text-3xl font-medium max-w-60 mt-4'
            type='text'
            value={userData.name || ''}
            onChange={(e) =>
              setUserData(prev => ({
                ...prev,
                name: e.target.value
              }))
            }
          />

        ) : (

          <p className='font-medium text-3xl text-neutral-800 mt-4'>
            {userData.name}
          </p>

        )
      }


      <hr className='bg-zinc-400 h-[1px] border-none' />


      {/* Contact Information */}

      <div>

        <p className='text-neutral-500 underline mt-3'>
          CONTACT INFORMATION
        </p>

        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>

          {/* Email */}

          <p className='font-medium'>
            Email Id:
          </p>

          <p className='text-blue-500'>
            {userData.email}
          </p>


          {/* Phone */}

          <p className='font-medium'>
            Phone:
          </p>

          {
            isEdit ? (

              <input
                className='bg-gray-100 max-w-52'
                type='text'
                value={userData.phone || ''}
                onChange={(e) =>
                  setUserData(prev => ({
                    ...prev,
                    phone: e.target.value
                  }))
                }
              />

            ) : (

              <p className='text-blue-400'>
                {userData.phone}
              </p>

            )
          }


          {/* Address */}

          <p className='font-medium'>
            Address:
          </p>

          {
            isEdit ? (

              <p>

                <input
                  className='bg-gray-50'
                  type='text'
                  value={userData.address?.line1 || ''}
                  onChange={(e) =>
                    setUserData(prev => ({
                      ...prev,
                      address: {
                        ...prev.address,
                        line1: e.target.value
                      }
                    }))
                  }
                />

                <br />

                <input
                  className='bg-gray-50'
                  type='text'
                  value={userData.address?.line2 || ''}
                  onChange={(e) =>
                    setUserData(prev => ({
                      ...prev,
                      address: {
                        ...prev.address,
                        line2: e.target.value
                      }
                    }))
                  }
                />

              </p>

            ) : (

              <p className='text-gray-500'>

                {userData.address?.line1}

                <br />

                {userData.address?.line2}

              </p>

            )
          }

        </div>

      </div>


      {/* Basic Information */}

      <div>

        <p className='text-neutral-500 underline mt-3'>
          BASIC INFORMATION
        </p>

        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>

          {/* Gender */}

          <p className='font-medium'>
            Gender:
          </p>

          {
            isEdit ? (

              <select
                className='max-w-20 bg-gray-100'
                value={userData.gender || ''}
                onChange={(e) =>
                  setUserData(prev => ({
                    ...prev,
                    gender: e.target.value
                  }))
                }
              >

                <option value=''>
                  Select
                </option>

                <option value='Male'>
                  Male
                </option>

                <option value='Female'>
                  Female
                </option>

              </select>

            ) : (

              <p className='text-gray-400'>
                {userData.gender}
              </p>

            )
          }


          {/* Date of Birth */}

          <p className='font-medium'>
            Birthday:
          </p>

          {
            isEdit ? (

              <input
                className='max-w-28 bg-gray-100'
                type='date'
                value={userData.dob || ''}
                onChange={(e) =>
                  setUserData(prev => ({
                    ...prev,
                    dob: e.target.value
                  }))
                }
              />

            ) : (

              <p className='text-gray-400'>
                {userData.dob}
              </p>

            )
          }

        </div>


        {/* Buttons */}

        <div className='mt-10'>

          {
            isEdit ? (

              <button
                className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white cursor-pointer'
                onClick={updateUserProfileData}
              >
                Save information
              </button>

            ) : (

              <button
                className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white cursor-pointer'
                onClick={() => setIsEdit(true)}
              >
                Edit
              </button>

            )
          }

        </div>

      </div>

    </div>
  )
}

export default MyProfile