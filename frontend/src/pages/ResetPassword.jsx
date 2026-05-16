import { useState } from "react";

import {
  useNavigate,
  useParams,
  Link
} from "react-router-dom";

import {
  Lock,
  CheckCircle,
  ArrowLeft,
  Tractor
} from "lucide-react";

import API from "../services/api";

function ResetPassword() {

  const navigate = useNavigate();

  const { token } = useParams();

  const [password, setPassword] =
    useState("");

  const [confirmPassword,
    setConfirmPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  const [error, setError] =
    useState("");

  // Reset Password

  const handleSubmit = async (e) => {

    e.preventDefault();

    // Password Match

    if (
      password !==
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

      await API.post(

        `/auth/reset-password/${token}`,

        {
          password
        }

      );

      setSuccess(true);

      // Redirect Login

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

      {/* Background Glow */}

      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-emerald-500/20 rounded-full blur-[120px]" />

      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-amber-500/10 rounded-full blur-[120px]" />

      {/* Main */}

      <div className="w-full max-w-md relative z-10">

        {/* Logo */}

        <div className="text-center mb-6">

          <div className="inline-flex p-3 bg-white/5 border border-white/10 rounded-3xl mb-3">

            <Tractor className="w-10 h-10 text-amber-400" />

          </div>

          <h1 className="text-4xl font-black text-white">

            Farm2Feature 🌾

          </h1>

          <p className="text-green-300/70 text-sm mt-2">

            Reset Your Password

          </p>

        </div>

        {/* Card */}

        <div className="backdrop-blur-2xl bg-white/[0.07] border border-white/10 shadow-2xl rounded-[36px] p-6 md:p-8">

          {/* Success */}

          {success ? (

            <div className="text-center py-6 animate-in fade-in">

              <div className="inline-flex p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-4">

                <CheckCircle className="w-10 h-10 text-emerald-400" />

              </div>

              <h2 className="text-2xl font-bold text-emerald-400 mb-2">

                Password Updated ✅

              </h2>

              <p className="text-green-100/70 text-sm">

                Redirecting to login page...

              </p>

            </div>

          ) : (

            <>

              {/* Heading */}

              <div className="mb-6 text-center">

                <h2 className="text-2xl font-bold text-white">

                  Create New Password 🔒

                </h2>

                <p className="text-green-200/50 text-xs mt-1">

                  Enter your new secure password

                </p>

              </div>

              {/* Error */}

              {error && (

                <div className="bg-red-500/10 border border-red-500/20 text-red-300 p-3 rounded-2xl mb-4 text-sm">

                  {error}

                </div>

              )}

              {/* Form */}

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >

                {/* Password */}

                <div className="relative">

                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-green-300/40">

                    <Lock className="w-4 h-4" />

                  </div>

                  <input
                    type="password"
                    placeholder="New Password"
                    value={password}
                    onChange={(e) =>
                      setPassword(
                        e.target.value
                      )
                    }
                    required
                    className="w-full pl-11 pr-4 py-4 rounded-2xl border border-white/10 bg-black/20 text-white placeholder:text-white/20 outline-none focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/10"
                  />

                </div>

                {/* Confirm Password */}

                <div className="relative">

                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-green-300/40">

                    <Lock className="w-4 h-4" />

                  </div>

                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(
                        e.target.value
                      )
                    }
                    required
                    className="w-full pl-11 pr-4 py-4 rounded-2xl border border-white/10 bg-black/20 text-white placeholder:text-white/20 outline-none focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/10"
                  />

                </div>

                {/* Submit */}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 text-green-950 font-black py-4 rounded-2xl shadow-xl transition-all duration-300"
                >

                  {loading
                    ? "Updating Password..."
                    : "Reset Password 🚀"}

                </button>

              </form>

            </>

          )}

          {/* Divider */}

          <div className="flex items-center my-6">

            <div className="flex-1 border-t border-white/10"></div>

            <span className="px-3 text-green-200/30 text-xs uppercase">

              OR

            </span>

            <div className="flex-1 border-t border-white/10"></div>

          </div>

          {/* Back */}

          <Link
            to="/"
            className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 text-sm uppercase tracking-wider transition"
          >

            <ArrowLeft className="w-4 h-4 text-amber-400" />

            Back To Login

          </Link>

        </div>

      </div>

    </div>
  );
}

export default ResetPassword;