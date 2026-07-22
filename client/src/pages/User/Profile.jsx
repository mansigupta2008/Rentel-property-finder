import { useEffect, useState } from "react";
import Loader from "../../components/Loader";
import { getProfile } from "../../services/authService";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await getProfile();
      setUser(response.user);
    } catch (error) {
      console.error("Profile Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <div className="bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-8">
          My Profile
        </h1>

        <div className="space-y-5">
          <div>
            <label className="font-semibold">Name</label>
            <input
              type="text"
              value={user?.name || ""}
              readOnly
              className="w-full mt-2 border rounded-lg p-3 bg-gray-100"
            />
          </div>

          <div>
            <label className="font-semibold">Email</label>
            <input
              type="email"
              value={user?.email || ""}
              readOnly
              className="w-full mt-2 border rounded-lg p-3 bg-gray-100"
            />
          </div>

          <div>
            <label className="font-semibold">Role</label>
            <input
              type="text"
              value={user?.role || ""}
              readOnly
              className="w-full mt-2 border rounded-lg p-3 bg-gray-100"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;