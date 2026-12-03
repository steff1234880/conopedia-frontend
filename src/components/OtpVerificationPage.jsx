import React, { useState, useRef, useEffect } from 'react';
import { Mail } from 'lucide-react';
import leftLogo from '../assets/left-logo.png';
import canopediaWordmark from '../assets/canopedia-wordmark.png';

/**
 * Canopedia OTP Verification Page (UI Only)
 *
 * Matches the Figma split-screen design and Conopidea theme:
 * - Left Panel: Canopedia wordmark, sphere logo, "Knowledge beyond horizons."
 * - Right Panel: Mail icon badge, "Verify Your Account" heading, 6-digit OTP
 *   inputs (auto-advance, backspace navigation, paste support), "Submit" button,
 *   "Resend OTP" with countdown timer UI, and "Back" navigation button.
 */
export default function OtpVerificationPage({ contact = '', onBack, onVerifySuccess }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(30);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const formatCountdown = (secs) => `00:${String(secs).padStart(2, '0')}`;

  const handleChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const nextOtp = [...otp];
    nextOtp[index] = digit;
    setOtp(nextOtp);
    if (error) setError('');
    if (isSuccess) setIsSuccess(false);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const nextOtp = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i += 1) {
      nextOtp[i] = pasted[i];
    }
    setOtp(nextOtp);
    if (error) setError('');
    if (isSuccess) setIsSuccess(false);
    const focusIdx = Math.min(pasted.length, 5);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 6) {
      setError('Please enter all 6 digits of the verification code.');
      return;
    }
    setError('');
    setIsSuccess(true);
    if (onVerifySuccess) {
      onVerifySuccess(code);
    }
  };

  const handleResend = () => {
    if (countdown > 0) return;
    setOtp(['', '', '', '', '', '']);
    setCountdown(30);
    setError('');
    setIsSuccess(false);
    inputRefs.current[0]?.focus();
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

      {/* RIGHT PANEL (OTP Verification Form) */}
      <section
        aria-label="OTP Verification Form"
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

        <div className="z-10 w-full max-w-[380px] flex flex-col items-center text-center">
          {/* Mail Icon Badge */}
          <div className="mb-6 flex flex-col items-center">
            <div className="w-[58px] h-[58px] rounded-2xl bg-white border border-[#edf2f7] shadow-[0_4px_14px_rgba(0,0,0,0.04)] flex items-center justify-center">
              <Mail className="w-5 h-5 text-[#006ee6] stroke-[2]" />
            </div>
          </div>

          <h2 className="text-[23px] sm:text-[26px] font-bold text-[#1e2733] tracking-tight mb-2.5">
            Verify Your Account
          </h2>

          <p className="text-[12px] sm:text-[12.5px] leading-relaxed text-[#718096] font-normal max-w-[330px] mb-7">
            Enter the 6-digit verification code sent to{' '}
            <span className="font-semibold text-[#1e2733]">
              {contact || 'your registered email address or mobile number'}
            </span>
            .
          </p>

          <form onSubmit={handleSubmit} noValidate className="w-full space-y-4">
            {/* 6 Separate OTP Input Boxes */}
            <div
              className="flex items-center justify-center gap-2 sm:gap-2.5"
              onPaste={handlePaste}
            >
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  aria-label={`OTP digit ${idx + 1}`}
                  className="w-11 h-12 sm:w-12 sm:h-13 rounded-xl bg-white border border-[#e2e8f0] text-center text-lg font-bold text-[#1e2733] outline-hidden transition-all focus:border-[#006ee6] focus:ring-2 focus:ring-[#006ee6]/20"
                />
              ))}
            </div>

            {error && <p className="text-[11px] text-red-500 text-center">{error}</p>}

            {/* Primary Submit Button */}
            <div className="pt-1">
              <button
                type="submit"
                className="w-full h-[46px] rounded-full bg-[#006ee6] hover:bg-[#0060cb] active:bg-[#0054b3] text-white text-[14px] font-semibold transition-all duration-150 shadow-sm active:scale-[0.99] flex items-center justify-center cursor-pointer"
              >
                Submit
              </button>
            </div>

            {/* Resend OTP with Countdown Timer */}
            <div className="text-left pl-1">
              <button
                type="button"
                onClick={handleResend}
                disabled={countdown > 0}
                className={`text-[12px] font-medium transition ${
                  countdown > 0
                    ? 'text-[#006ee6]/80 cursor-default'
                    : 'text-[#006ee6] hover:underline cursor-pointer'
                }`}
              >
                {countdown > 0
                  ? `Resend OTP · ${formatCountdown(countdown)}`
                  : 'Resend OTP'}
              </button>
            </div>

            {/* Back Navigation Button */}
            <div>
              <button
                type="button"
                onClick={onBack}
                className="w-full h-[46px] rounded-full bg-[#edf6fd] hover:bg-[#e2f0fb] active:bg-[#d8eaf8] text-[#006ee6] text-[13.5px] font-medium transition-all duration-150 flex items-center justify-center cursor-pointer"
              >
                Back
              </button>
            </div>
          </form>

          {isSuccess && (
            <div className="mt-5 w-full p-3.5 rounded-xl bg-[#ecfdf5] border border-[#a7f3d0] text-left">
              <p className="text-[12.5px] font-semibold text-[#065f46]">Code entered!</p>
              <p className="text-[11.5px] text-[#047857] mt-0.5">
                6-digit verification code ({otp.join('')}) is ready for verification.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

