import { useState } from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  Mail,
  Smartphone,
  ArrowLeft,
  CheckCircle,
  ShieldCheck,
  Lock,
  RefreshCcw
} from "lucide-react";

import API from "../services/api";

function ForgotPassword() {

  const navigate = useNavigate();

  // Method

  const [method, setMethod] =
    useState("email");

  // Email

  const [email, setEmail] =
    useState("");

  // Phone

  const [phone, setPhone] =
    useState("");

  const [otp, setOtp] =
    useState("");

  // Password

  const [newPassword,
    setNewPassword] =
    useState("");

  const [confirmPassword,
    setConfirmPassword] =
    useState("");

  // UI States

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  // Flow States

  const [otpSent, setOtpSent] =
    useState(false);

  const [verified, setVerified] =
    useState(false);

  const [passwordUpdated,
    setPasswordUpdated] =
    useState(false);

  // =====================================
  // FORMAT PHONE
  // =====================================

  const formatPhone = (number) => {

    if (number.startsWith("+91")) {

      return number;
    }

    return `+91${number}`;
  };

  // =====================================
  // EMAIL RESET LINK
  // =====================================

  const sendResetLink = async (
    e
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      setError("");

      setSuccess("");

      const res = await API.post(

        "/auth/send-reset-link",

        {
          email
        }

      );

      setSuccess(

        "Reset link sent to your email 📩"

      );

    } catch (err) {

      console.log(err);

      setError(

        err.response?.data?.message ||

        "Failed to send email"

      );

    } finally {

      setLoading(false);
    }
  };

  // =====================================
  // SEND OTP
  // =====================================

  const sendOTP = async () => {

    try {

      setLoading(true);

      setError("");

      setSuccess("");

      const res = await API.post(

        "/auth/send-phone-otp",

        {
          phone:
          formatPhone(phone)
        }

      );

      setOtpSent(true);

      setSuccess(

        "OTP sent successfully 📱"

      );

    } catch (err) {

      console.log(err);

      setError(

        err.response?.data?.message ||

        "Failed to send OTP"

      );

    } finally {

      setLoading(false);
    }
  };

  // =====================================
  // VERIFY OTP
  // =====================================

  const verifyOTP = async () => {

    try {

      setLoading(true);

      setError("");

      setSuccess("");

      const res = await API.post(

        "/auth/verify-phone-otp",

        {

          phone:
          formatPhone(phone),

          otp

        }

      );

      setVerified(true);

      setSuccess(

        "Phone verified successfully ✅"

      );

    } catch (err) {

      console.log(err);

      setError(

        err.response?.data?.message ||

        "Invalid OTP"

      );

    } finally {

      setLoading(false);
    }
  };

  // =====================================
  // RESET PASSWORD
  // =====================================

  const resetPassword = async () => {

    if (
      newPassword !==
      confirmPassword
    ) {

      setError(
        "Passwords do not match"
      );

      return;
    }

    try {

      setLoading(true);

      setError("");

      setSuccess("");

      const res = await API.post(

        "/auth/reset-password",

        {

          phone:
          formatPhone(phone),

          new_password:
          newPassword

        }

      );

      setPasswordUpdated(true);

      setSuccess(

        "Password updated successfully 🎉"

      );

      setTimeout(() => {

        navigate("/");

      }, 2500);

    } catch (err) {

      console.log(err);

      setError(

        err.response?.data?.message ||

        "Password reset failed"

      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-emerald-950 flex items-center justify-center p-4 overflow-hidden relative">

      {/* Glow */}

      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-green-500/20 rounded-full blur-[120px]" />

      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-amber-500/10 rounded-full blur-[120px]" />

      {/* Main */}

      <div className="w-full max-w-md relative z-10">

        {/* Header */}

        <div className="text-center mb-6">

          <h1 className="text-4xl font-black text-white">

            Farm2Feature 🌾

          </h1>

          <p className="text-green-300/70 text-sm mt-2">

            Secure Password Recovery

          </p>

        </div>

        {/* Card */}

        <div className="backdrop-blur-2xl bg-white/[0.07] border border-white/10 rounded-[32px] p-6 shadow-2xl">

          {/* Tabs */}

          {!otpSent && !verified && (

            <div className="flex bg-black/20 p-1 rounded-2xl mb-5">

              <button
                onClick={() =>
                  setMethod("email")
                }
                className={`flex-1 py-3 rounded-xl font-bold text-sm transition ${
                  method === "email"
                    ? "bg-amber-400 text-green-950"
                    : "text-white"
                }`}
              >

                Email Reset

              </button>

              <button
                onClick={() =>
                  setMethod("phone")
                }
                className={`flex-1 py-3 rounded-xl font-bold text-sm transition ${
                  method === "phone"
                    ? "bg-amber-400 text-green-950"
                    : "text-white"
                }`}
              >

                Phone OTP

              </button>

            </div>

          )}

          {/* Error */}

          {error && (

            <div className="bg-red-500/10 border border-red-500/20 text-red-300 p-3 rounded-2xl mb-4 text-sm text-center">

              {error}

            </div>

          )}

          {/* Success */}

          {success && (

            <div className="bg-green-500/10 border border-green-500/20 text-green-300 p-3 rounded-2xl mb-4 text-sm flex items-center justify-center gap-2">

              <CheckCircle className="w-4 h-4" />

              {success}

            </div>

          )}

          {/* EMAIL */}

          {method === "email" && !otpSent && (

            <form
              onSubmit={sendResetLink}
              className="space-y-4"
            >

              <div className="relative">

                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-300/40" />

                <input
                  type="email"
                  placeholder="Enter Email Address"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                  required
                  className="w-full pl-11 pr-4 py-4 rounded-2xl border border-white/10 bg-black/20 text-white"
                />

              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-green-950 font-black py-4 rounded-2xl"
              >

                {loading
                  ? "Sending..."
                  : "Send Reset Link 📩"}

              </button>

            </form>

          )}

          {/* PHONE */}

          {method === "phone" && (

            <div className="space-y-4">

              {/* Phone */}

              <div className="relative">

                <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-300/40" />

                <input
                  type="text"
                  placeholder="9901815624"
                  disabled={otpSent}
                  value={phone}
                  onChange={(e) =>
                    setPhone(
                      e.target.value
                    )
                  }
                  className="w-full pl-11 pr-4 py-4 rounded-2xl border border-white/10 bg-black/20 text-white disabled:opacity-50"
                />

              </div>

              {/* Send OTP */}

              {!otpSent && (

                <button
                  onClick={sendOTP}
                  className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-green-950 font-black py-4 rounded-2xl"
                >

                  Send OTP 📱

                </button>

              )}

              {/* OTP */}

              {otpSent && !verified && (

                <>

                  <input
                    type="text"
                    placeholder="Enter 6 Digit OTP"
                    value={otp}
                    onChange={(e) =>
                      setOtp(
                        e.target.value
                      )
                    }
                    maxLength={6}
                    className="w-full px-4 py-4 rounded-2xl border border-white/10 bg-black/20 text-white text-center tracking-[10px] text-xl"
                  />

                  <button
                    onClick={verifyOTP}
                    className="w-full bg-green-500 text-white font-black py-4 rounded-2xl"
                  >

                    Verify OTP ✅

                  </button>

                  <button
                    onClick={sendOTP}
                    className="w-full bg-white/5 border border-white/10 text-white py-3 rounded-2xl flex items-center justify-center gap-2"
                  >

                    <RefreshCcw className="w-4 h-4" />

                    Resend OTP

                  </button>

                </>

              )}

              {/* Reset */}

              {verified && !passwordUpdated && (

                <>

                  <div className="relative">

                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-300/40" />

                    <input
                      type="password"
                      placeholder="New Password"
                      value={newPassword}
                      onChange={(e) =>
                        setNewPassword(
                          e.target.value
                        )
                      }
                      className="w-full pl-11 pr-4 py-4 rounded-2xl border border-white/10 bg-black/20 text-white"
                    />

                  </div>

                  <div className="relative">

                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-300/40" />

                    <input
                      type="password"
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) =>
                        setConfirmPassword(
                          e.target.value
                        )
                      }
                      className="w-full pl-11 pr-4 py-4 rounded-2xl border border-white/10 bg-black/20 text-white"
                    />

                  </div>

                  <button
                    onClick={resetPassword}
                    className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-white font-black py-4 rounded-2xl"
                  >

                    Reset Password 🔒

                  </button>

                </>

              )}

            </div>

          )}

          {/* Divider */}

          <div className="flex items-center my-5">

            <div className="flex-1 border-t border-white/10"></div>

            <span className="px-3 text-green-200/30 text-xs uppercase">

              OR

            </span>

            <div className="flex-1 border-t border-white/10"></div>

          </div>

          {/* Back */}

          <Link
            to="/"
            className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2"
          >

            <ArrowLeft className="w-4 h-4 text-amber-400" />

            Back To Login

          </Link>

        </div>

        {/* Footer */}

        <div className="text-center mt-5 text-green-200/30 text-xs">

          © 2026 Farm2Feature • AI Agriculture Initiative

        </div>

      </div>

    </div>
  );
}

export default ForgotPassword;