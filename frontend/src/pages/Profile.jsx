import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { ArrowLeft, User, Mail, Edit, Save, Loader2 } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
  });
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await updateProfile(formData);
      setMessage('Profile updated successfully!');
      setEditing(false);
    } catch (error) {
      setMessage('Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-[#1e293b] hover:bg-[#334155] text-[#f1f5f9] font-semibold py-3 px-6 rounded-xl transition-all duration-300 border border-[#334155] hover:border-[#475569] flex items-center space-x-2 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#38bdf8] to-[#0284c7] bg-clip-text text-transparent">
              My Profile
            </h1>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="bg-gradient-to-r from-[#0284c7] to-[#0ea5e9] hover:from-[#0369a1] hover:to-[#0284c7] text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#0ea5e9]/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <Edit className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            )}
          </div>

          {message && (
            <div
              className={`mb-6 p-4 rounded-xl border ${
                message.includes('success')
                  ? 'bg-green-500/10 border-green-500/20 text-green-400'
                  : 'bg-red-500/10 border-red-500/20 text-red-400'
              }`}
            >
              {message}
            </div>
          )}

          {editing ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[#cbd5e1] text-sm font-semibold mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className=" w-full bg-[#1e293b]/50 border border-[#334155] rounded-xl px-4 py-3 text-[#f1f5f9] placeholder-[#f8fafc]0 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all duration-300 "
                  required
                />
              </div>

              <div>
                <label className="block text-[#cbd5e1] text-sm font-semibold mb-2">Bio</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className=" w-full bg-[#1e293b]/50 border border-[#334155] rounded-xl px-4 py-3 text-[#f1f5f9] placeholder-[#f8fafc]0 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all duration-300  h-32 resize-none"
                  placeholder="Tell us about yourself..."
                />
              </div>

              <div>
                <label className="block text-[#cbd5e1] text-sm font-semibold mb-2">
                  Avatar URL
                </label>
                <input
                  type="url"
                  value={formData.avatar}
                  onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                  className=" w-full bg-[#1e293b]/50 border border-[#334155] rounded-xl px-4 py-3 text-[#f1f5f9] placeholder-[#f8fafc]0 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all duration-300 "
                  placeholder="https://example.com/avatar.jpg"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-gradient-to-r from-[#0284c7] to-[#0ea5e9] hover:from-[#0369a1] hover:to-[#0284c7] text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#0ea5e9]/50 disabled:opacity-50 disabled:cursor-not-allowed flex-1 flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(false);
                    setFormData({
                      name: user?.name || '',
                      bio: user?.bio || '',
                      avatar: user?.avatar || '',
                    });
                  }}
                  className="bg-[#1e293b] hover:bg-[#334155] text-[#f1f5f9] font-semibold py-3 px-6 rounded-xl transition-all duration-300 border border-[#334155] hover:border-[#475569] flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center space-x-6">
                <div className="w-24 h-24 bg-gradient-to-br from-[#0ea5e9] to-[#0284c7] rounded-2xl flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-[#0ea5e9]/50">
                  {user?.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  ) : (
                    user?.name?.charAt(0).toUpperCase()
                  )}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-[#f1f5f9]">{user?.name}</h2>
                  <p className="text-[#94a3b8] flex items-center mt-1">
                    <Mail className="w-4 h-4 mr-2" />
                    {user?.email}
                  </p>
                </div>
              </div>

              {user?.bio && (
                <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-6 bg-[#1e293b]/30">
                  <h3 className="text-sm font-semibold text-[#94a3b8] mb-2">BIO</h3>
                  <p className="text-[#e2e8f0]">{user.bio}</p>
                </div>
              )}

              <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-6 bg-[#1e293b]/30">
                <h3 className="text-sm font-semibold text-[#94a3b8] mb-2">ACCOUNT INFO</h3>
                <div className="space-y-2 text-[#e2e8f0]">
                  <p>
                    <span className="text-[#f8fafc]0">Member since:</span>{' '}
                    {new Date(user?.createdAt).toLocaleDateString()}
                  </p>
                  <p>
                    <span className="text-[#f8fafc]0">Account ID:</span> {user?._id}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;