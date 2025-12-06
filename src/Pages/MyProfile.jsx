import { onAuthStateChanged, updateProfile } from 'firebase/auth';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { auth } from '../firebase/firebase.config';
import { toast } from 'react-toastify';
import Loading from './Loading';

const MyProfile = () => {

    const [user, setUser] = useState(null);
    const [displayName, setDisplayName] = useState("");
    const [photoURL , setPhotoURL] = useState("");
    const navigate = useNavigate();

    useEffect(()=>{
        const unSubscribe =onAuthStateChanged(auth,(currentUser) =>{
            if(currentUser){
                setUser(currentUser);
                setDisplayName(currentUser.displayName || "");
                setPhotoURL(currentUser.photoURL || "")
            }else{
                navigate("/login")
            }
        });
        return()=> unSubscribe();
    },[navigate]);



    const handleUpdate = async (e) => {
    e.preventDefault();
    if (!auth.currentUser) return;

    try {
      await updateProfile(auth.currentUser, {
        displayName: displayName,
        photoURL: photoURL,
      });
      toast.success("Profile Updated Successfully!", { autoClose: 2000 });
      setUser({ ...auth.currentUser });
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (!user) {
    return <Loading></Loading>;
  }
    return (
        <div>
           <div className="flex justify-center mt-10">
      <div className="bg-white shadow-lg rounded-xl p-6 w-[400px] text-center">
        <img
          src={user.photoURL || "https://i.ibb.co/0jqHpnp/default-avatar.png"}
          alt="Profile"
          className="w-24 h-24 mx-auto rounded-full border-4 border-green-500"
        />
        <h2 className="text-2xl font-bold mt-4 text-green-700">{user.displayName || "Unnamed User"}</h2>
        <p className="text-gray-600">{user.email}</p>

        <form onSubmit={handleUpdate} className="mt-5 space-y-3">
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Update Name"
            className="border w-full p-2 rounded-md"
          />
          <input
            type="text"
            value={photoURL}
            onChange={(e) => setPhotoURL(e.target.value)}
            placeholder="Update Photo URL"
            className="border w-full p-2 rounded-md"
          />
          <button
            type="submit"
            className="bg-green-600 text-white py-2 w-full rounded-md hover:bg-green-700"
          >
            Update Profile
          </button>
        </form>

        
      </div>
    </div>
        </div>
    );
};

export default MyProfile;