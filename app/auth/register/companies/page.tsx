"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Modal } from "../../../../components/modalComponent";
import { InputField } from "../../../../components/InputField";

export default function RegisterCompaniesPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        description: "",
        password: "",
        confirmPassword: "",
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [modal, setModal] = useState<{
        isOpen: boolean;
        type: "success" | "error";
        title: string;
        message: string;
    }>({ isOpen: false, type: "success", title: "", message: "" });

    const setField = (name: string, value: string) => {
        setFormData((s) => ({ ...s, [name]: value }));
        setErrors((e) => ({ ...e, [name]: "" }));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setField(e.target.name, e.target.value);

    const handleModalClose = () => {
        setModal({ ...modal, isOpen: false });
        if (modal.type === "success") router.push("/auth/login");
    };

    const validateStep = () => {
        const newErrors: { [key: string]: string } = {};
        if (step === 1) {
            if (!formData.name) newErrors.name = "Nama perusahaan harus diisi";
            if (!formData.email) newErrors.email = "Email harus diisi";
        }
        if (step === 2) {
            if (!formData.phone) newErrors.phone = "Nomor telepon harus diisi";
            if (!formData.address) newErrors.address = "Alamat harus diisi";
            if (!formData.description) newErrors.description = "Deskripsi harus diisi";
        }
        if (step === 3) {
            if (!formData.password) newErrors.password = "Password harus diisi";
            if (!formData.confirmPassword) newErrors.confirmPassword = "Konfirmasi password harus diisi";
            if (formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword) {
                newErrors.confirmPassword = "Password dan konfirmasi password tidak sama";
            }
        }
        return newErrors;
    };

    const handleNext = () => {
        const currentErrors = validateStep();
        if (Object.keys(currentErrors).length === 0) setStep((s) => s + 1);
        else setErrors(currentErrors);
    };

    const handleBack = () => {
        if (step === 1) router.push("/auth/register/societies");
        else setStep((s) => s - 1);
    };

    const handleSubmit = async () => {
        const currentErrors = validateStep();
        if (Object.keys(currentErrors).length > 0) {
            setErrors(currentErrors);
            return;
        }

        try {
            const res = await fetch("https://learn.smktelkom-mlg.sch.id/jobsheeker//companies", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "441439f74c994f1c9641e7eb6cadd7ae12fa1e72",
                },
                body: JSON.stringify(formData),
            });

            let data: any = null;
            try {
                data = await res.json();
            } catch {
                data = await res.text();
            }

            if (!res.ok || (data && data.success === false)) {
                setModal({
                    isOpen: true,
                    type: "error",
                    title: "Registrasi Gagal",
                    message: data?.message || "Terjadi kesalahan saat registrasi.",
                });
                return;
            }

            setModal({
                isOpen: true,
                type: "success",
                title: "Registrasi Berhasil",
                message: "Akun perusahaan berhasil dibuat!",
            });
        } catch (err) {
            console.error(err);
            setModal({
                isOpen: true,
                type: "error",
                title: "Registrasi Gagal",
                message: "Terjadi kesalahan saat registrasi.",
            });
        }
    };

    const getStepContent = () => {
        switch (step) {
            case 1:
                return { title: "ayo bergabung!", desc: "Masukkan nama perusahaan dan email aktif." };
            case 2:
                return { title: "Kontak dan Deskripsi", desc: "Isi nomor telepon, alamat, dan deskripsi perusahaan." };
            case 3:
                return { title: "Lindungi Akunmu", desc: "Buat password yang kuat dan konfirmasi password." };
            default:
                return { title: "", desc: "" };
        }
    };

    const { title, desc } = getStepContent();

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <>
                        <InputField
                            label="Nama Perusahaan"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            error={errors.name}
                            placeholder="Masukkan nama perusahaan"
                            icon="/icon/home-icon.svg"
                        />
                        <InputField
                            label="Email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            error={errors.email}
                            placeholder="Masukkan email aktif"
                            icon="/icon/email-icon.svg"
                        />
                    </>
                );

            case 2:
                return (
                    <>
                        <div className="flex gap-4 w-full">
                            <div className="flex-1">
                                <InputField
                                    label="Nomor Telepon"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    error={errors.phone}
                                    placeholder="Masukkan nomor telepon"
                                    icon="/icon/telephone-icon.svg"
                                />
                            </div>
                            <div className="flex-1">
                                <InputField
                                    label="Alamat"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    error={errors.address}
                                    placeholder="Masukkan alamat perusahaan"
                                    icon="/icon/location-icon.svg"
                                />
                            </div>
                        </div>

                        <InputField
                            label="Deskripsi"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            error={errors.description}
                            placeholder="Deskripsikan perusahaan"
                            icon="/icon/application-icon.svg"
                        />
                    </>
                );

            case 3:
                return (
                    <>
                        <InputField
                            label="Password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={handleChange}
                            error={errors.password}
                            placeholder="Buat password"
                            icon="/icon/password-icon.svg"
                            toggleIcon={{ visible: showPassword, onToggle: () => setShowPassword((s) => !s) }}
                        />
                        <InputField
                            label="Konfirmasi Password"
                            name="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            error={errors.confirmPassword}
                            placeholder="Konfirmasi password"
                            icon="/icon/password-icon.svg"
                            toggleIcon={{ visible: showConfirmPassword, onToggle: () => setShowConfirmPassword((s) => !s) }}
                        />
                    </>
                );

            default:
                return null;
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
                    <p className="font-display text-7xl text-blue-800">{title}</p>
                    <p className="text-gray-500 text-base">{desc}</p>
                </div>

                <div className="flex flex-col gap-4 mt-4">{renderStep()}</div>

                <div className="flex gap-4 mt-8">
                    <button
                        onClick={handleBack}
                        className="mt-8 px-8 bg-blue-100 text-blue-700 py-3 rounded-full font-medium hover:bg-blue-200 transition-all"
                    >
                        Kembali
                    </button>
                    <button
                        onClick={step === 3 ? handleSubmit : handleNext}
                        className="mt-8 px-8 bg-blue-600 text-white py-3 rounded-full font-medium hover:bg-blue-700 transition-all"
                    >
                        {step === 3 ? "Daftar" : "Lanjut"}
                    </button>
                </div>
            </div>

            <Modal {...modal} onClose={handleModalClose} />
        </div>
    );
}
