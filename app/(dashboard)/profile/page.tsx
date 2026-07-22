'use client';

import { useEffect, useState } from 'react';
import { User, Lock, Mail, ImageIcon, Save, Key } from 'lucide-react';
import { useSession } from 'next-auth/react';
import ZaikaAiButton from '@/components/ui/ZaikaAiButton';
import Toast from '@/components/ui/Toast';
import { useToast } from '@/app/hooks/useToast';
import { avatarOptions, getAvatarDisplay } from '@/lib/avatars';

import { motion } from 'framer-motion';

// ... (existing imports)

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const { toasts, showToast, removeToast } = useToast();

  const [profile, setProfile] = useState({
    name: '',
    email: '',
    avatar: '',
    image: '',
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [selectedAvatar, setSelectedAvatar] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/profile');
      const data = await res.json();
      setProfile(data.user);
      setSelectedAvatar(data.user.avatar || '');
    } catch (error) {
      showToast('Failed to load profile', 'error');
    }
  };

  const updateProfile = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profile.name,
          avatar: selectedAvatar
        })
      });

      if (!res.ok) throw new Error('Failed to update');

      const data = await res.json();
      setProfile(data.user);

      await update({
        ...session,
        user: {
          ...session?.user,
          name: data.user.name,
          avatar: data.user.avatar
        }
      });

      showToast('Profile updated successfully!', 'success');
    } catch (error) {
      showToast('Failed to update profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      showToast('Password must be at least 6 characters', 'error');
      return;
    }

    setPasswordLoading(true);

    try {
      const res = await fetch('/api/profile/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
        })
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to change password');

      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });

      showToast('Password changed successfully!', 'success');
    } catch (error: any) {
      showToast(error.message, 'error');
    } finally {
      setPasswordLoading(false);
    }
  };

  const avatarDisplay = getAvatarDisplay({
    avatar: selectedAvatar,
    image: profile.image,
    name: profile.name
  });

  const isGoogleUser = !!profile.image && !profile.avatar;

  // Animation Variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemAnim = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div>
      {/* Toast Notifications */}
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-8 mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <User className="text-zaika-primary" size={32} />
          <h1 className="text-3xl md:text-5xl font-black text-zaika-navy tracking-tight">My Profile</h1>
        </div>
        <p className="text-xl text-gray-500 font-medium">Manage your account settings and preferences.</p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid lg:grid-cols-3 gap-6"
      >

        {/* Left — Profile Preview */}
        <motion.div variants={itemAnim} className="lg:col-span-1">
          <div className="bg-white rounded-3xl shadow-subtle border border-zaika-border p-6 sm:p-8 sticky top-24">
            <h2 className="text-xl font-bold text-zaika-navy mb-6 text-center">Profile Preview</h2>

            <div className="flex flex-col items-center">
              <div className="w-32 h-32 mb-6 rounded-full border border-zaika-border shadow-sm flex items-center justify-center bg-gray-50 overflow-hidden relative group">
                {/* Display Image (Used for both Google Image and DiceBear Avatars) */}
                {avatarDisplay.type === 'image' && (
                  <img
                    src={avatarDisplay.value}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}

                {/* Fallback Initial */}
                {avatarDisplay.type === 'initial' && (
                  <span className="text-zaika-navy font-black text-5xl">{avatarDisplay.value}</span>
                )}
              </div>

              <h3 className="text-xl font-bold text-zaika-navy mb-1 text-center break-all">{profile.name}</h3>
              <p className="text-gray-400 text-sm mb-6 break-all text-center font-medium">{profile.email}</p>

              {isGoogleUser && (
                <div className="px-4 py-2 bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100 rounded-full">
                  Google Account
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Right — Settings */}
        <motion.div variants={itemAnim} className="lg:col-span-2 space-y-6">

          {/* Basic Info */}
          <div className="bg-white rounded-3xl shadow-subtle border border-zaika-border p-6 sm:p-8 text-zaika-navy">
            <h2 className="text-xl font-bold text-zaika-navy mb-6 flex items-center gap-2">
              <User className="text-zaika-primary" size={22} />
              Basic Information
            </h2>

            <div className="space-y-4">

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-zaika-border rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary/20 focus:border-zaika-primary font-medium text-zaika-navy text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                <input
                  type="email"
                  value={profile.email}
                  disabled
                  className="w-full px-4 py-3 border border-gray-200 bg-gray-100 text-gray-400 rounded-xl font-medium text-sm cursor-not-allowed"
                />
                <p className="text-xs text-gray-400 mt-1.5 font-medium">Email cannot be changed</p>
              </div>

              <div className="pt-2">
                <ZaikaAiButton
                  onClick={updateProfile}
                  icon={Save}
                  disabled={loading}
                  className="w-full justify-center shadow-sm"
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </ZaikaAiButton>
              </div>
            </div>
          </div>

          {/* Avatar Selection */}
          <div className="bg-white rounded-3xl shadow-subtle border border-zaika-border p-6 sm:p-8 text-zaika-navy">
            <h2 className="text-xl font-bold text-zaika-navy mb-6 flex items-center gap-2">
              <ImageIcon className="text-zaika-primary" size={22} />
              Choose Avatar
            </h2>

            <div className="space-y-6">

              {/* Google Profile Image Option */}
              {profile.image && (
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Google Profile Image</p>
                  <button
                    onClick={() => setSelectedAvatar('')}
                    className={`p-1 border rounded-xl overflow-hidden transition-all hover:scale-105 cursor-pointer ${selectedAvatar === ''
                        ? 'border-zaika-primary ring-2 ring-zaika-primary/20'
                        : 'border-zaika-border bg-white hover:border-gray-300 shadow-sm'
                      }`}
                  >
                    <img
                      src={profile.image}
                      alt="Google profile"
                      className="w-16 h-16 object-cover rounded-lg"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                </div>
              )}

              {/* Name Initial Option */}
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Name Initial</p>
                <button
                  onClick={() => setSelectedAvatar('initial')}
                  className={`p-1 border rounded-xl overflow-hidden transition-all hover:scale-105 cursor-pointer ${selectedAvatar === 'initial'
                      ? 'border-zaika-primary ring-2 ring-zaika-primary/20 bg-gray-50'
                      : 'border-zaika-border bg-white hover:border-gray-300 shadow-sm'
                    }`}
                >
                  <div className="w-16 h-16 flex items-center justify-center text-3xl font-black text-zaika-navy bg-gray-50 rounded-lg">
                    {profile.name?.[0]?.toUpperCase() || 'C'}
                  </div>
                </button>
              </div>

              {/* Illustrated Avatars */}
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Illustrated Avatars</p>
                {/* Responsive Grid: 4 cols on mobile, 6 on sm, 8 on md */}
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
                  {avatarOptions.map(avatar => (
                    <button
                      key={avatar.id}
                      onClick={() => setSelectedAvatar(avatar.id)}
                      className={`border rounded-xl transition-all hover:scale-105 aspect-square overflow-hidden bg-gray-50 cursor-pointer ${selectedAvatar === avatar.id
                          ? 'border-zaika-primary ring-2 ring-zaika-primary/20'
                          : 'border-zaika-border bg-white hover:border-gray-300 shadow-sm'
                        }`}
                      title={avatar.label}
                    >
                      <img
                        src={avatar.src}
                        alt={avatar.label}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Change Password */}
          {!isGoogleUser && (
            <div className="bg-white rounded-3xl shadow-subtle border border-zaika-border p-6 sm:p-8 text-zaika-navy">
              <h2 className="text-xl font-bold text-zaika-navy mb-6 flex items-center gap-2">
                <Lock className="text-zaika-primary" size={22} />
                Change Password
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Current Password</label>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) =>
                      setPasswordForm({ ...passwordForm, currentPassword: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-gray-50 border border-zaika-border rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary/20 focus:border-zaika-primary font-medium text-zaika-navy text-sm"
                    placeholder="Enter current password"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">New Password</label>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) =>
                      setPasswordForm({ ...passwordForm, newPassword: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-gray-50 border border-zaika-border rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary/20 focus:border-zaika-primary font-medium text-zaika-navy text-sm"
                    placeholder="Min. 6 characters"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Confirm New Password</label>
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) =>
                      setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-gray-50 border border-zaika-border rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary/20 focus:border-zaika-primary font-medium text-zaika-navy text-sm"
                    placeholder="Re-enter new password"
                  />
                </div>

                <div className="pt-2">
                  <ZaikaAiButton
                    onClick={changePassword}
                    icon={Key}
                    disabled={
                      passwordLoading ||
                      !passwordForm.currentPassword ||
                      !passwordForm.newPassword
                    }
                    className="w-full justify-center shadow-sm"
                    variant="secondary"
                  >
                    {passwordLoading ? 'Changing...' : 'Change Password'}
                  </ZaikaAiButton>
                </div>
              </div>
            </div>
          )}

          {/* Google User Info */}
          {isGoogleUser && (
            <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6 text-blue-800">
              <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
                <Lock size={22} className="text-blue-600" />
                Google Account
              </h2>
              <p className="text-sm font-medium leading-relaxed">
                You signed in using Google. Password management is handled by your Google
                account. You cannot change your password here.
              </p>
            </div>
          )}

        </motion.div>
      </motion.div>
    </div>
  );
}