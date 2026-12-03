import React from 'react';
import { ShieldCheck } from 'lucide-react';
import leftLogo from '../assets/left-logo.png';
import canopediaWordmark from '../assets/canopedia-wordmark.png';

/**
 * Canopedia Password Reset Success Page (UI Only)
 *
 * Matches the reference screenshot:
 * - Left Panel: Conopidea branding, blue background illustration, "Knowledge beyond horizons."
 * - Right Panel: Blue circular shield-check icon, "Your password has been reset",
 *   "Successfully" heading, and blue rounded "Back to Sign In" button.
 */
export default function PasswordResetSuccessPage({ onBackToSignIn }) {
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

      {/* RIGHT PANEL (Password Reset Success) */}
      <section
        aria-label="Password Reset Success"
        className="relative w-full md:w-[59%] lg:w-[60%] xl:w-[61%] min-h-[460px] md:min-h-screen flex flex-col items-center justify-center px-6 sm:px-12 py-12 md:py-16 bg-white overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute -top-16 left-[18%] w-56 h-56 rounded-full bg-[#eef5fb] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-16 -right-12 w-64 h-64 rounded-full bg-[#eef5fb] pointer-events-none"
        />

        <div className="z-10 w-full max-w-[360px] flex flex-col items-center text-center">
          {/* Blue Circular Shield-Check Icon */}
          <div className="w-20 h-20 rounded-full bg-[#0066cc] text-white shadow-[0_10px_24px_rgba(0,102,204,0.28)] flex items-center justify-center mb-6">
            <ShieldCheck className="w-9 h-9 stroke-[2]" />
          </div>

          <p className="text-[13px] sm:text-[13.5px] text-[#718096] font-normal mb-1">
            Your password has been reset
          </p>

          <h2 className="text-[24px] sm:text-[26px] font-bold text-[#1e2733] tracking-tight mb-6">
            Successfully
          </h2>

          <button
            type="button"
            onClick={onBackToSignIn}
            className="w-full h-[46px] rounded-full bg-[#0066cc] hover:bg-[#0058b3] active:bg-[#004c9e] text-white text-[14px] font-semibold transition-all duration-150 shadow-sm active:scale-[0.99] flex items-center justify-center cursor-pointer"
          >
            Back to Sign In
          </button>
        </div>
      </section>
    </div>
  );
}

