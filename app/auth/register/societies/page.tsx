"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Modal } from "../../../../components/modalComponent";
import { InputField } from "../../../../components/InputField";
import { CustomSelect } from "../../../component/customSelect";
import { CustomDatePicker } from "../../../component/customDatePicker";

export default function RegisterSocietiesPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    gender: "",
    date_of_birth: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [modal, setModal] = useState<{ isOpen: boolean; type: "success" | "error"; title: string; message: string }>({
    isOpen: false,
    type: "success",
    title: "",
    message: "",
  });

  const setField = (name: string, value: string) => {
    setFormData((s) => ({ ...s, [name]: value }));
    setErrors((e) => ({ ...e, [name]: "" }));
  };

  // === MODAL CLOSE ===
  const handleModalClose = () => {
    setModal({ ...modal, isOpen: false });

    if (modal.type === "success") {
      router.push("/auth/login");
    }
  };

  const handleNext = () => {
    const currentErrors = validateStep();
    if (Object.keys(currentErrors).length === 0) setStep((s) => s + 1);
    else setErrors(currentErrors);
  };
  const handleBack = () => setStep((s) => Math.max(0, s - 1));

  const validateStep = () => {
    const newErrors: { [key: string]: string } = {};
    if (step === 1) {
      if (!formData.name) newErrors.name = "Nama harus diisi";
      if (!formData.email) newErrors.email = "Email harus diisi";
    }
    if (step === 2) {
      if (!formData.gender) newErrors.gender = "Jenis kelamin harus dipilih";
      if (!formData.date_of_birth) newErrors.date_of_birth = "Tanggal lahir harus diisi";
      if (!formData.phone) newErrors.phone = "Nomor telepon harus diisi";
      if (!formData.address) newErrors.address = "Alamat harus diisi";
    }
    if (step === 3) {
      if (!formData.password) newErrors.password = "Password harus diisi";
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Konfirmasi password tidak cocok";
    }
    return newErrors;
  };

  const handleSubmit = async () => {
    console.log("handleSubmit dipanggil");
    console.log("formData:", formData);
    console.log("API URL:", `${process.env.NEXT_PUBLIC_API_URL}//societies`);
    console.log("APP KEY:", process.env.NEXT_PUBLIC_APP_KEY);

    const currentErrors = validateStep();
    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
      return;
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}//societies`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
        },
        body: JSON.stringify(formData),
      });

      console.log("fetch selesai, status:", res.status);

      let data: any = null;
      try {
        data = await res.json();
      } catch {
        console.warn("Response bukan JSON, menggunakan text");
        data = await res.text();
      }
      console.log("response body:", data);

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
        message: "Akun Anda berhasil dibuat!",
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setField(e.target.name, e.target.value);

  const getStepContent = () => {
    switch (step) {
      case 0:
        return { title: "Ayo Bergabung!", desc: "Temukan peluang luar biasa dari perusahaan-perusahaan terkemuka dan ambil langkah berikutnya dalam perjalanan karier Anda.." };
      case 1:
        return { title: "masukkan Data Pribadi", desc: "Masukkan nama lengkap dan email aktif Anda." };
      case 2:
        return { title: "sedikit lagi", desc: "Isi informasi tambahan agar kami dapat mengenali Anda." };
      case 3:
        return { title: "kasih sandi dulu...", desc: "Buat password yang kuat untuk akun Anda." };
      default:
        return { title: "", desc: "" };
    }
  };

  const { title, desc } = getStepContent();

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="flex gap-4 mt-4">
            <button onClick={() => setStep(1)} className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-all">Saya Cari Pekerjaan</button>
            <a href="/auth/register/companies" className="bg-blue-100 text-blue-700 px-8 py-3 rounded-full hover:bg-blue-200 transition-all">Saya Cari Pekerja</a>
          </div>
        );
      case 1:
        return (
          <>
            <InputField label="Nama" name="name" icon="/icon/profile-icon.svg" value={formData.name} onChange={handleChange} error={errors.name} placeholder="Masukkan nama lengkap" />
            <InputField label="Email" name="email" icon="/icon/email-icon.svg" value={formData.email} onChange={handleChange} error={errors.email} placeholder="Masukkan email aktif" />
          </>
        );
      case 2:
        return (
          <>
            <div className="flex gap-4">
              <div className="flex-1">
                <CustomSelect
                  label="Jenis Kelamin"
                  name="gender"
                  value={formData.gender}
                  onSelect={(val) => setField("gender", val)}
                  error={errors.gender}
                  options={[{ value: "MALE", label: "Laki-laki" }, { value: "FEMALE", label: "Perempuan" }]}
                />
              </div>
              <div className="flex-1">
                <CustomDatePicker
                  label="Tanggal Lahir"
                  name="date_of_birth"
                  value={formData.date_of_birth}
                  onSelect={(iso) => setField("date_of_birth", iso)}
                  error={errors.date_of_birth}
                />
              </div>
            </div>

            <InputField label="Nomor Telepon" name="phone" icon="/icon/telephone-icon.svg" value={formData.phone} onChange={handleChange} error={errors.phone} placeholder="Masukkan nomor telepon" />
            <InputField label="Alamat" name="address" icon="/icon/location-icon.svg" value={formData.address} onChange={handleChange} error={errors.address} placeholder="Masukkan alamat lengkap" />
          </>
        );
      case 3:
        return (
          <>
            <InputField label="Password" name="password" type={showPassword ? "text" : "password"} icon="/icon/password-icon.svg" value={formData.password} onChange={handleChange} error={errors.password} placeholder="Masukkan password" toggleIcon={{ visible: showPassword, onToggle: () => setShowPassword((s) => !s) }} />
            <InputField label="Konfirmasi Password" name="confirmPassword" type={showPassword ? "text" : "password"} icon="/icon/password-icon.svg" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} placeholder="Ulangi password" />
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

          <div className="flex flex-col gap-4 mt-4">{renderStep()}</div>

          {step > 0 && (
            <div className="flex gap-4 mt-8">
              <button onClick={handleBack} className="mt-8 px-8 bg-blue-100 text-blue-700 py-3 rounded-full font-medium transition-all duration-150">Kembali</button>
              <button onClick={step === 3 ? handleSubmit : handleNext} className="mt-8 px-8 bg-blue-600 text-white py-3 rounded-full font-medium hover:bg-blue-700 transition-all duration-150">{step === 3 ? "Daftar" : "Lanjut"}</button>
            </div>
          )}
        </div>
      </div>

      <Modal {...modal} onClose={handleModalClose} />
    </div>
  );
}
