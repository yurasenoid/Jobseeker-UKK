"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { InputField } from "../../../components/InputField";

export default function LoginPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [errorModal, setErrorModal] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLogin = async () => {
        setLoading(true);
        setErrorModal(false);

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}//auth`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password
                }),
            });

            if (!res.ok) {
                console.error("Login failed:", res.status);
                setErrorModal(true);
                setLoading(false);
                return;
            }

            const data = await res.json();
            console.log("Login success:", data);

            
            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);


            if (data.role === "HRD") {
                router.push("/company/dashboard");
            } else if (data.role === "SOCIETY") {
                router.push("/society/dashboard");
            } else {
                router.push("/");
            }

        } catch (err) {
            console.error(err);
            setErrorModal(true);
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="grid grid-cols-2 h-screen w-full relative">
            <div className="items-center flex justify-center flex-col gap-2">
                <Image src="/auth-page.png" alt="Login Ilustration" width={725} height={725} />
                <p className="text-base mx-42  text-center text-gray-500">
                    Temukan peluang luar biasa dari perusahaan-perusahaan terkemuka dan ambil langkah berikutnya dalam perjalanan karier Anda.
                </p>
            </div>
            <div className="flex gap-8 flex-col justify-center mx-28 mr-42">
                <div className="flex flex-col gap-2">
                    <p className="font-display text-7xl text-blue-800">Selamat Datang!</p>
                    <p className="text-gray-500 text-base">Masukkan email dan password untuk masuk kedalam platform yang akan membantu Anda menemukan pekerjaan impian Anda</p>
                </div>
                <div className="flex flex-col gap-4">
                    <InputField
                        label="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Masukkan email aktif yang keren itu!"
                        type="email"
                        icon="/icon/profile-icon.svg"
                    />

                    <InputField
                        label="Kata Sandi"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Masukkan kata sandi-mu! jaga rahasianya ya!"
                        type={showPassword ? "text" : "password"}
                        icon="/icon/password-icon.svg"
                        toggleIcon={{
                            visible: showPassword,
                            onToggle: () => setShowPassword(!showPassword),
                        }}
                    />
                </div>
                <div className="flex gap-3 mt-3">
                    <button onClick={handleLogin} disabled={loading} className="px-6 bg-blue-600 cursor-pointer text-white py-3 rounded-full hover:bg-blue-700 transition-all duration-150">
                        Masuk
                    </button>
                </div>
            </div>
        </div>
    )
}