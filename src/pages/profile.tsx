const Profile = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>
      <p className="mb-2"><span className="font-semibold">Name:</span> John Doe</p>
      <p className="mb-2"><span className="font-semibold">Email:</span> john@example.com</p>
      <button className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
        Logout
      </button>
    </div>
  );
};

export default Profile;
