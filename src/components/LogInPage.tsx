'use client';
import { useState } from "react";
import { useRouter } from 'next/navigation';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import LandingNavbar from "./LandingNavbar";



export default function LogInPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [step, setStep] = useState<"login" | "success">("login");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const [rememberMe, setRememberMe] = useState(false);


    const handleLogin = async () => {
        setIsLoading(true);
        setError("");

        try {
            const res = await fetch("/api/auth/signin", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const raw = await res.text();
            let data: any; try { data = JSON.parse(raw); } catch { data = { message: raw }; }

            if (!res.ok) throw new Error(data?.message || "Login failed.");

            const token: string | undefined = data?.token;
            if (!token) throw new Error("No token returned from server.");

            localStorage.setItem("auth_token", token);

            const meRes = await fetch("/api/auth/me", {
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
                cache: "no-store",
            });
            const me = await meRes.json();
            if (!meRes.ok) throw new Error(me?.message || "Failed to load profile");

            // store user for BountiesHome / Navbar
            localStorage.setItem("user", JSON.stringify(me.user || null));
            window.dispatchEvent(new Event("user-updated")); // optional: notify listeners

            setStep("success");
        } catch (err: any) {
            setError(err?.message || "Something went wrong.");
        } finally {
            setIsLoading(false);
        }
    };





    return (

        <div style={{ fontFamily: "var(--font-satoshi) !important" }}
            className="fixed inset-0  flex items-center justify-center bg-[#000006]">
            <LandingNavbar />
            <svg
                viewBox="0 0 1200 900"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full"
            >
                <defs>
                    {/* soft purple radial vignette behind everything */}


                    <radialGradient id="bgGlow" cx="50%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.10" />
                        <stop offset="60%" stopColor="#7c3aed" stopOpacity="0.0" />
                    </radialGradient>


                    {/* outer glow filter */}

                    <filter id="outerGlow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="98" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    {/* inner soft bloom along the rim */}
                    <filter id="innerBloom" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="6" />
                    </filter>

                    {/* stroke color with a hot white core */}
                    <linearGradient id="rimGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="45%" stopColor="#c4b5fd" />   {/* lavender */}
                        <stop offset="55%" stopColor="#ffffff" />   {/* white core */}
                        <stop offset="70%" stopColor="#a78bfa" />   {/* violet */}
                    </linearGradient>
                </defs>

                {/* background vignette */}
                <rect width="1200" height="800" fill="url(#bgGlow)" />

                {/*
          Place a big circle whose center is BELOW the frame,
          so only the top arc is visible.
          Tweak cx/cy/r to match your canvas.
        */}
                <g transform="translate(0,0)">
                    {/* soft halo */}
                    <circle
                        cx="600" cy="880" r="560"
                        fill="none"
                        stroke="#7c3aed"
                        strokeWidth="42"
                        opacity="0.45"
                        filter="url(#outerGlow)"
                    />

                    {/* main rim (blurred a touch for bloom) */}
                    <circle
                        cx="600" cy="880" r="560"
                        fill="none"
                        stroke="url(#rimGradient)"
                        strokeWidth="14"
                        strokeLinecap="round"
                        filter="url(#innerBloom)"
                    />

                    {/* crisp highlight line on top of the bloom */}
                    <circle
                        cx="600" cy="880" r="560"
                        fill="none"
                        stroke="#c4b5fd"
                        strokeWidth="4"
                        strokeLinecap="round"
                    />
                </g>
            </svg>

            <div className="relative bg-[#FFFFFF] rounded-2xl  p-6 w-11/12 max-w-sm">
                {step === "login" && (
                    <>
                        <div className="flex gap-2 items-center mb-2">
                            <img src="/kfLogo.svg" alt="" />
                            <h1
                                style={{ fontFamily: "var(--font-satoshi) !important" }}
                                className="text-xl font-bold text-[#000006]">KF Network</h1>
                        </div>
                        <h2
                            style={{ fontFamily: "var(--font-satoshi) !important" }}
                            className="text-base font-semibold  mb-1 text-[#404040]">Provide your admin login details below</h2>
                        <p className="text-center text-gray-500 text-sm mb-5">
                        </p>
                        <h1 className="font-medium	text-base mb-2">Email</h1>
                        <input
                            type="email"
                            placeholder="Type your admin email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full mb-3 p-3 border border-gray-300 rounded-lg focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed text-sm"
                        />
                        <h1 className="font-medium	text-base mb-2">Password</h1>
                        <div className="relative mb-4">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Type your admin password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required

                                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed text-sm pr-10"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute top-3 right-3 text-gray-500"
                            >
                                <FontAwesomeIcon
                                    icon={showPassword ? faEyeSlash : faEye}
                                    style={{ fontSize: "15px", color: "#B0B1B2" }}
                                />
                            </button>
                        </div>
                        <div className="mb-4 flex items-center justify-between">
                            <label htmlFor="remember" className="inline-flex items-center gap-1 cursor-pointer select-none">
                                <input
                                    id="remember"
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="size-3 accent-[#8447FF] rounded outline-none focus:ring-2 focus:ring-[#8447FF]/30"
                                />
                                <span className="text-[#737373] font-semibold">Remember me</span>
                            </label>

                            <button type="button" className="text-[#8447FF] font-semibold hover:underline">
                                Forgotten Password ?
                            </button>
                        </div>


                        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

                        <button
                            onClick={handleLogin}
                            disabled={isLoading}
                            className="bg-[#8447FF] text-white py-2.5 px-4 rounded-lg w-full mb-3 text-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? "Logging in..." : "Log Into Account"}
                        </button>






                    </>
                )}

                {step === "success" && (
                    <div className="text-center p-6">
                        <h2 className="text-2xl font-semibold mb-4">Log In Successful</h2>
                        <div className="flex justify-center mb-6">
                            <img src="/check 1.svg" alt="Success" className="w-28 h-28" />
                        </div>
                        <button
                            onClick={() => router.push("/Overview")}
                            className="border border-gray-300 text-gray-700 py-3 px-4 rounded-lg w-full text-sm font-semibold"
                        >
                            Continue
                        </button>
                    </div>
                )}
            </div>
        </div>


    );
}
