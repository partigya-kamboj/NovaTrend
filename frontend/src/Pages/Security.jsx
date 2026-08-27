import React , { useState } from "react";
const Security = () => {
  const [message, setMessage] = useState("");
  const [passwordData, setPasswordData] = useState({current:"",newPassword:"", confirm:""});
  const [email, setEmail] = useState("");
 const [phone, setPhone] = useState("");
 const showMessage = (msg) => {
  setMessage(msg);
  setTimeout(()=>{
    setMessage("");
  },3000);
};
const updatePassword = () => {
if(
    !passwordData.current ||
    !passwordData.newPassword ||
    !passwordData.confirm
  ){
    showMessage("Please fill all password fields ❌");
    return;
  }
if(passwordData.newPassword !== passwordData.confirm){
    showMessage("New password and confirm password do not match ❌");
    return;
  }
showMessage("Password updated successfully ✅");};
const updateEmail = () => {
if(!email){
    showMessage("Email is required ❌");
    return;
  }
if(!email.includes("@")){
    showMessage("Please enter valid email address ❌");
    return;
  }
  showMessage("Email updated successfully ✅");

};
const updatePhone = () => {
if(!phone){
    showMessage("Phone number is required ❌");
    return;
  }if(phone.length !== 10){
    showMessage("Phone number must be 10 digits ❌");
    return;
  }showMessage("Phone number updated successfully ✅");
};
  return (
    <div className="min-h-screen bg-gray-100 p-8">
        {
        message && (
          <div className="fixed top-5 right-5 bg-[#0A263C] text-white px-6 py-3 rounded-xl shadow-2xl z-50 animate-bounce">
            {message}
          </div>
        )
      }
      <div className="max-w-4xl mx-auto">
        <div className="bg-[#0A263C] text-white rounded-2xl p-6 shadow-lg mb-8">
          <h1 className="text-3xl font-bold">Security</h1>
          <p className="text-gray-300 mt-2">
            Manage your account security settings.
          </p>
        </div>
       <div className="bg-white rounded-2xl shadow-md p-6">
  <h2 className="text-xl font-semibold text-[#0A263C]">
    Change Password
  </h2>
<p className="text-gray-500 mb-5">
    Update your account password regularly.
  </p>
<div className="space-y-4">
   <div className="space-y-4">

<input
  type="password"
  placeholder="Current Password"
  value={passwordData.current}
  onChange={(e)=>
    setPasswordData({
      ...passwordData,
      current:e.target.value
    })
  }
  className="w-full border rounded-lg p-3 outline-none focus:border-[#0A263C]"/>
<input
  type="password"
  placeholder="New Password"
  value={passwordData.newPassword}
  onChange={(e)=>
    setPasswordData({
      ...passwordData,
      newPassword:e.target.value
    })
  }
  className="w-full border rounded-lg p-3 outline-none focus:border-[#0A263C]"/>
<input
  type="password"
  placeholder="Confirm Password"
  value={passwordData.confirm}
  onChange={(e)=>
    setPasswordData({
      ...passwordData,
      confirm:e.target.value
    })
  }
  className="w-full border rounded-lg p-3 outline-none focus:border-[#0A263C]"/>
</div>
</div>
<button
onClick={updatePassword}
className="mt-5 bg-[#0A263C] text-white px-6 py-2 rounded-lg hover:bg-[#123d5d]"
>
Update Password
</button>
</div>
<div className="bg-white rounded-2xl shadow-md p-6">
  <h2 className="text-xl font-semibold text-[#0A263C]">
    Email Address
  </h2><p className="text-gray-500 mb-4">
    Update your email address.
  </p>
  <input
    type="email"
    placeholder="yourmail@example.com"
    className="w-full border rounded-lg p-3 outline-none focus:border-[#0A263C]"/>
<button
onClick={()=>showMessage("Email updated successfully ✅")}
className="mt-5 bg-[#0A263C] text-white px-6 py-2 rounded-lg">Update Email
</button>
</div>
<div className="bg-white rounded-2xl shadow-md p-6">
  <h2 className="text-xl font-semibold text-[#0A263C]">
    Phone Number
  </h2>
<p className="text-gray-500 mb-4">
    Update your mobile number.
  </p>
<input
    type="tel"
    placeholder="+91 XXXXX XXXXX"
    className="w-full border rounded-lg p-3 outline-none focus:border-[#0A263C]"/>
    <button
onClick={()=>showMessage("Phone number updated successfully ✅")}
className="mt-5 bg-[#0A263C] text-white px-6 py-2 rounded-lg">Update Number
</button>
</div> 
<div className="bg-white rounded-2xl shadow-md p-6">
  <h2 className="text-xl font-semibold text-[#0A263C]">
    Two-Factor Authentication
  </h2>
<p className="text-gray-500 mb-4">
    Add an extra layer of security.
  </p>
<input
    type="text"
    placeholder="Enter OTP"
    className="w-full border rounded-lg p-3 outline-none focus:border-[#0A263C] mb-5"/>
<div className="flex justify-between items-center">
    <span className="text-gray-600">
      Enable 2FA
    </span>
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" className="sr-only peer" />
      <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-[#0A263C]"></div>
    </label>
  </div>
</div>
<div className="bg-white rounded-2xl shadow-md p-6 flex justify-between items-center"> 
    <div> <h2 className="text-xl font-semibold text-red-800"> Logout from All Devices </h2> <p className="text-gray-500"> Sign out from every logged-in device. </p> </div> <button
onClick={()=>showMessage("Logged out from all devices 🔒")}
className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600">
Logout
</button></div>
<div></div>
    </div>
    </div>
  );
};
export default Security;