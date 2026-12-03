import React, { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
import leftLogo from '../assets/left-logo.png';
import canopediaWordmark from '../assets/canopedia-wordmark.png';

/**
 * Canopedia Reset Your Password Page (UI Only)
 *
 * Matches the Figma split-screen design and Conopidea theme:
 * - Left Panel: Canopedia wordmark, sphere logo, "Knowledge beyond horizons."
 * - Right Panel: Lock badge, "Reset Your Password" heading, New Password &
 *   Confirm New Password inputs with show/hide toggles, client-side validation,
 *   "Reset Password" button, and "Back to Login" navigation link.
 */
export default function ResetPasswordPage({ onBackToLogin, onResetSuccess }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!newPassword.trim()) {
      nextErrors.newPassword = 'New password is required';
    } else if (newPassword.length < 8) {
      nextErrors.newPassword = 'Password must be at least 8 characters';
    }

    if (!confirmPassword.trim()) {
      nextErrors.confirmPassword = 'Please confirm your new password';
    } else if (newPassword !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSuccess(true);
    if (onResetSuccess) {
      onResetSuccess();
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-white text-[#1e2733] select-none">
      {/* LEFT PANEL (Canopedia Branding) */}
      <section
        aria-label="Brand Presentation"
        className="relative w-full md:w-[41%] lg:w-[40%] xl:w-[39%] min-h-[360px] md:min-h-screen flex flex-col justify-between items-center text-center px-6 py-7 sm:px-10 sm:py-9 lg:px-12 lg:py-10 overflow-hidden bg-gradient-to-b from-[#8fd8fa] via-[#aee3fb] to-[#daf1fd]"
      >
        <div
          aria-hidden="true"
          className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-white/40 blur-[2px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute top-[4%] right-[30%] w-6 h-6 rounded-full bg-white/80 blur-[0.5px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute top-[16%] -right-8 w-44 h-44 rounded-full bg-white/45 blur-[1px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-white/50 blur-[2px] pointer-events-none"
        />

        <header className="w-full flex items-center justify-start z-10 pl-1 sm:pl-2">
          <img
            src={canopediaWordmark}
            alt="canopedia"
            className="h-5 sm:h-5.5 w-auto object-contain pointer-events-none"
            loading="eager"
          />
        </header>

        <div className="z-10 flex flex-col items-center max-w-[320px] sm:max-w-xs my-auto py-4">
          <div className="relative mb-6 sm:mb-8 flex items-center justify-center">
            <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 flex items-center justify-center transition-transform duration-300 hover:scale-[1.03]">
              <img
                src={leftLogo}
                alt="Canopedia Sphere Logo"
                className="w-full h-full object-contain pointer-events-none select-none drop-shadow-[0_12px_26px_rgba(25,95,170,0.18)]"
                loading="eager"
              />
            </div>
          </div>

          <h1 className="text-2xl sm:text-[28px] lg:text-[31px] font-bold text-[#1b2f44] tracking-tight leading-[1.24]">
            Knowledge beyond
            <br />
            horizons.
          </h1>
        </div>

        <footer className="z-10 mt-auto pt-4 pb-1">
          <p className="text-[11px] sm:text-[11.5px] font-medium tracking-[0.14em] text-[#4b6a80] uppercase">
            CANOPEDIA · Learn. Grow. Go beyond.
          </p>
        </footer>
      </section>

      {/* RIGHT PANEL (Reset Password Form) */}
      <section
        aria-label="Reset Password Form"
        className="relative w-full md:w-[59%] lg:w-[60%] xl:w-[61%] min-h-[480px] md:min-h-screen flex flex-col items-center justify-center px-6 sm:px-12 py-10 md:py-16 bg-white overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute top-[28%] left-[10%] w-20 h-20 rounded-full bg-[#e8f6fd] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute top-[32%] right-[10%] w-22 h-22 rounded-full bg-[#e8f6fd] pointer-events-none"
        />

        <div className="z-10 w-full max-w-[360px] sm:max-w-[390px] flex flex-col items-center text-center">
          {/* Lock Icon Badge & Password Dots */}
          <div className="mb-6 flex flex-col items-center">
            <div className="w-[58px] h-[58px] rounded-2xl bg-white border border-[#edf2f7] shadow-[0_4px_14px_rgba(0,0,0,0.04)] flex items-center justify-center mb-2">
              <Lock className="w-5 h-5 text-[#475569] stroke-[2]" />
            </div>
            <div className="flex items-center gap-1 text-[#1e293b] text-sm font-bold tracking-[0.2em] select-none">
              <span>*</span>
              <span>*</span>
              <span>*</span>
              <span>*</span>
              <span>*</span>
              <span>*</span>
              <span>*</span>
            </div>
          </div>

          <h2 className="text-[23px] sm:text-[26px] font-bold text-[#1e2733] tracking-tight mb-2.5">
            Reset Your Password
          </h2>

          <p className="text-[12px] sm:text-[12.5px] leading-relaxed text-[#718096] font-normal max-w-[320px] mb-7">
            Create a new password for your account. Make sure it&apos;s at least 8 characters long.
          </p>

          <form onSubmit={handleSubmit} noValidate className="w-full space-y-3.5">
            {/* New Password */}
            <div className="text-left">
              <div className="relative rounded-2xl bg-white border border-[#e2e8f0] px-4 pt-2.5 pb-2 pr-11 transition-all focus-within:border-[#006ee6] focus-within:ring-1 focus-within:ring-[#006ee6]">
                <label
                  htmlFor="reset-new-password"
                  className="block text-[10.5px] font-medium text-[#718096] mb-0.5"
                >
                  New Password
                </label>
                <input
                  id="reset-new-password"
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (errors.newPassword) {
                      setErrors((prev) => ({ ...prev, newPassword: null }));
                    }
                    if (isSuccess) setIsSuccess(false);
                  }}
                  placeholder="Enter new password"
                  className="w-full text-[13.5px] font-medium text-[#1e2733] outline-hidden bg-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#475569] cursor-pointer p-1"
                >
                  {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.newPassword && (
                <span className="text-[11px] text-red-500 mt-1 ml-1 block">
                  {errors.newPassword}
                </span>
              )}
            </div>

            {/* Confirm New Password */}
            <div className="text-left">
              <div className="relative rounded-2xl bg-white border border-[#e2e8f0] px-4 pt-2.5 pb-2 pr-11 transition-all focus-within:border-[#006ee6] focus-within:ring-1 focus-within:ring-[#006ee6]">
                <label
                  htmlFor="reset-confirm-password"
                  className="block text-[10.5px] font-medium text-[#718096] mb-0.5"
                >
                  Confirm New Password
                </label>
                <input
                  id="reset-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) {
                      setErrors((prev) => ({ ...prev, confirmPassword: null }));
                    }
                    if (isSuccess) setIsSuccess(false);
                  }}
                  placeholder="Confirm new password"
                  className="w-full text-[13.5px] font-medium text-[#1e2733] outline-hidden bg-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                  }
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#475569] cursor-pointer p-1"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <span className="text-[11px] text-red-500 mt-1 ml-1 block">
                  {errors.confirmPassword}
                </span>
              )}
            </div>

            {/* Primary Button: Reset Password */}
            <div className="pt-1">
              <button
                type="submit"
                className="w-full h-[46px] rounded-full bg-[#006ee6] hover:bg-[#0060cb] active:bg-[#0054b3] text-white text-[14px] font-semibold transition-all duration-150 shadow-sm active:scale-[0.99] flex items-center justify-center cursor-pointer"
              >
                Reset Password
              </button>
            </div>

            {/* Secondary Link: Back to Login */}
            <div>
              <button
                type="button"
                onClick={onBackToLogin}
                className="w-full h-[46px] rounded-full bg-[#edf6fd] hover:bg-[#e2f0fb] active:bg-[#d8eaf8] text-[#006ee6] text-[13.5px] font-medium transition-all duration-150 flex items-center justify-center cursor-pointer"
              >
                Back to Login
              </button>
            </div>
          </form>

          {isSuccess && (
            <div className="mt-5 w-full p-3.5 rounded-xl bg-[#ecfdf5] border border-[#a7f3d0] text-left">
              <p className="text-[12.5px] font-semibold text-[#065f46]">
                Password Updated Successfully
              </p>
              <p className="text-[11.5px] text-[#047857] mt-0.5">
                Redirecting you to the Login page...
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

