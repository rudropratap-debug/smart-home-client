import React, { useState } from 'react';
import { ref, onValue, set } from "firebase/database";
import database from "../../firebase.config";
import Showdata from './Showdata';
import RealTIme from './RealTIme';

const Home = () => {
  const [sensorData, setSensorData] = useState({
    MQ135: '',
    MQ2: '',
    MQ3: '',
    MQ6: '',
  });

  const [profile, setProfile] = useState({
    userName: 'John Doggy ',
    profilePicture: 'https://www.w3schools.com/howto/img_avatar.png',
  });

  const handleSensorDataChange = (e) => {
    setSensorData({
      ...sensorData,
      [e.target.name]: e.target.value,
    });
  };

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile({
          ...profile,
          profilePicture: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  
  return (
    <div className="min-h-screen p-6 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600">
      {/* Profile Section */}
      <div className="p-6 mb-8 bg-white shadow-lg rounded-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Profile Picture */}
            <div className="relative">
              <img
                src={profile.profilePicture}
                alt="User Avatar"
                className="w-24 h-24 border-4 border-white rounded-full shadow-md"
              />
              <label className="absolute bottom-0 right-0 p-1 text-white rounded-full cursor-pointer bg-primary">
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleProfilePictureChange}
                />
                <i className="fas fa-camera"></i>
              </label>
            </div>
            {/* Profile Name */}
            <div>
              <input
                type="text"
                name="userName"
                value={profile.userName}
                onChange={handleProfileChange}
                className="w-48 text-xl font-semibold text-center input input-bordered"
                placeholder="Enter your name"
              />
            </div>
          </div>
          {/* Profile Actions */}
          <div>
            <button className="px-6 py-2 text-lg text-white btn btn-accent">Edit Profile</button>
          </div>
        </div>
      </div>

      {/* Header Section */}
      <h2 className="mb-8 text-3xl font-bold text-center text-white animate__animated animate__fadeInUp">Sensor Dashboard</h2>



        {/* Manual Data Section */}
       
        

       {/* <RealTIme></RealTIme> */}
       <Showdata></Showdata> 
</div>
    
  
 
 
  );

  };

export default Home;