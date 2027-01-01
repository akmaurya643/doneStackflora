
import React, { useState } from "react";
import { siteConfig } from "../data";
import {
    UploadCloud,
    User,
    Mail,
    Phone,
    GraduationCap,
    BriefcaseBusiness,
    FileText,
    CheckCircle2,
    ArrowUpRight,
    X,
    Link as LinkIcon,
    Sparkles,
} from "lucide-react";

const initialFormData = {
    fullName: "",
    email: "",
    phone: "",
    category: "",
    education: "",
    experience: "",
    skills: "",
    portfolio: "",
    message: "",
};

const inputClass =
    "w-full min-w-0 rounded-xl border border-[#e3e2dc] bg-[#f6f5f1] px-4 py-3.5 text-sm text-[#19191b] outline-none transition placeholder:text-[#9a9a9e] hover:border-ink/25 focus:border-ink/100 focus:bg-white focus:ring-4 focus:ring-ink/20";

const labelClass =
    "mb-2 block text-[11px] font-semibold tracking-wide text-[#19191b]";

const iconClass =
    "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9a9a9e]";

function FormField({ label, icon: Icon, children, className = "" }) {
    return (
        <div className={className}>
            <label className={labelClass}>{label}</label>
            <div className="relative">
                {Icon && <Icon size={17} className={iconClass} />}
                {children}
            </div>
        </div>
    );
}

function SectionTitle({ number, children }) {
    return (
        <div className="mb-5 mt-9 flex items-center gap-3 border-b border-[#e3e2dc] pb-3 first:mt-0">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-ink/5 text-[10px] font-bold text-ink">
                {number}
            </span>
            <h4 className="text-[10px] font-bold tracking-[1.7px] text-[#19191b]">
                {children}
            </h4>
        </div>
    );
}

export default function JobApplicationForm({ opportunities = [] }) {
    const [formData, setFormData] = useState(initialFormData);
    const [resume, setResume] = useState(null);
    const [resumeError, setResumeError] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleResume = (event) => {
        const file = event.target.files?.[0];

        setResumeError("");

        if (!file) {
            setResume(null);
            return;
        }

        if (!/\.(pdf|doc|docx)$/i.test(file.name)) {
            setResumeError("Please upload a PDF or Word document.");
            event.target.value = "";
            setResume(null);
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setResumeError("Resume size must be less than 5 MB.");
            event.target.value = "";
            setResume(null);
            return;
        }

        setResume(file);
    };

    const removeResume = () => {
        setResume(null);
        const input = document.getElementById("career-resume");
        if (input) input.value = "";
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        setError("");
        setResumeError("");

        if (!resume) {
            setResumeError("Please upload your resume.");
            return;
        }

        if (!/^[6-9]\d{9}$/.test(formData.phone)) {
            setError("Enter a valid 10-digit Indian mobile number.");
            return;
        }

        const applicationData = {
            ...formData,
            resume: {
                fileName: resume.name,
                fileSize: `${(resume.size / 1024 / 1024).toFixed(2)} MB`,
                fileType: resume.type,
                fileObject: resume,
            },
        };

        const body = [
            `Name: ${applicationData.fullName}`,
            `Email: ${applicationData.email}`,
            `Phone: ${applicationData.phone}`,
            `Area of interest: ${applicationData.category}`,
            `Education: ${applicationData.education}`,
            `Experience: ${applicationData.experience}`,
            `Skills: ${applicationData.skills}`,
            `Portfolio: ${applicationData.portfolio}`,
            `Message: ${applicationData.message}`,
            `Resume: ${resume.name} (attach this file before sending)`,
        ].join("\n");
        const subject = `Career enquiry from ${applicationData.fullName}`;
        window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        setSuccess(true);
    };

    return (
        <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-[26px] border border-ink/10 bg-white shadow-[0_25px_90px_rgba(58,43,103,0.08)] sm:rounded-4xl">

            {/* Form Header */}
            <div className="relative overflow-hidden border-b border-ink/10 bg-linear-to-br from-white via-[#f6f5f1] to-ink px-6 py-7 sm:px-9 sm:py-9">
                <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-ink/5 blur-3xl" />

                <div className="relative flex items-start justify-between gap-4">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-3 py-1.5 text-[9px] font-bold tracking-[2px] text-ink">
                            <GraduationCap size={14} />
                            APPLICATION FORM / 001
                        </span>

                        <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#19191b] sm:text-3xl">
                            Let's get to know you.
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-[#66666a] sm:text-sm">
                            Share your details and take the next step in your career.
                        </p>
                    </div>

                    <div className="shrink-0 rounded-xl border border-ink/10 bg-white px-3 py-2 text-xs font-bold text-ink shadow-sm">
                        01 <span className="text-[#9a9a9e]">/ 01</span>
                    </div>
                </div>
            </div>

            {success ? (
                <div className="px-6 py-16 text-center sm:px-10">
                    <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
                        <CheckCircle2 size={34} />
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold text-[#19191b]">
                        Email draft prepared
                    </h3>

                    <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#66666a]">
                        Your email app should open with your details. Review the draft, attach your
                        resume, and send it to STACKFLORA. Nothing is sent until you press Send.
                    </p>

                    <button
                        type="button"
                        onClick={() => setSuccess(false)}
                        className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#19191b] px-7 py-3.5 text-xs font-semibold text-white shadow-lg shadow-ink/10 transition hover:-translate-y-1 hover:bg-[#363438]"
                    >
                        Return to your enquiry
                        <ArrowUpRight size={17} />
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="px-5 py-7 sm:px-9 sm:py-9">

                    {/* Personal Information */}
                    <SectionTitle number="01">
                        PERSONAL INFORMATION
                    </SectionTitle>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <FormField label="Full Name *" icon={User}>
                            <input
                                className={`${inputClass} pl-11`}
                                name="fullName"
                                type="text"
                                placeholder="Enter your full name"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </FormField>

                        <FormField label="Email Address *" icon={Mail}>
                            <input
                                className={`${inputClass} pl-11`}
                                name="email"
                                type="email"
                                placeholder="you@company.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </FormField>

                        <FormField label="Phone Number *" icon={Phone}>
                            <input
                                className={`${inputClass} pl-11`}
                                name="phone"
                                type="tel"
                                inputMode="numeric"
                                maxLength={10}
                                placeholder="10-digit mobile number"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </FormField>

                        <FormField label="Education *" icon={GraduationCap}>
                            <input
                                className={`${inputClass} pl-11`}
                                name="education"
                                type="text"
                                placeholder="e.g. BCA, B.Tech, MBA"
                                value={formData.education}
                                onChange={handleChange}
                                required
                            />
                        </FormField>
                    </div>

                    {/* Role & Experience */}
                    <SectionTitle number="02">
                        ROLE & EXPERIENCE
                    </SectionTitle>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <FormField label="Position Applying For *" icon={BriefcaseBusiness}>
                            <select
                                className={`${inputClass} appearance-none pl-11`}
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select a job role</option>

                                {opportunities.map((job) => (
                                    <option key={job} value={job}>
                                        {job}
                                    </option>
                                ))}
                            </select>
                        </FormField>

                        <FormField label="Work Experience *" icon={BriefcaseBusiness}>
                            <select
                                className={`${inputClass} appearance-none pl-11`}
                                name="experience"
                                value={formData.experience}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select experience</option>
                                <option value="Fresher">Fresher</option>
                                <option value="Less than 1 year">Less than 1 year</option>
                                <option value="1-2 years">1-2 years</option>
                                <option value="2-4 years">2-4 years</option>
                                <option value="4+ years">4+ years</option>
                            </select>
                        </FormField>

                        <FormField label="Skills & Expertise *" className="sm:col-span-2">
                            <textarea
                                className={`${inputClass} resize-y`}
                                name="skills"
                                rows={3}
                                placeholder="Mention your skills, tools and technologies..."
                                value={formData.skills}
                                onChange={handleChange}
                                required
                            />
                        </FormField>

                        <FormField label="Portfolio / LinkedIn URL" icon={LinkIcon} className="sm:col-span-2">
                            <input
                                className={`${inputClass} pl-11`}
                                name="portfolio"
                                type="url"
                                placeholder="https://yourportfolio.com"
                                value={formData.portfolio}
                                onChange={handleChange}
                            />
                        </FormField>

                        <FormField label="Why do you want to join StackFlora?" className="sm:col-span-2">
                            <textarea
                                className={`${inputClass} resize-y`}
                                name="message"
                                rows={4}
                                placeholder="Tell us a little about yourself..."
                                value={formData.message}
                                onChange={handleChange}
                            />
                        </FormField>
                    </div>

                    {/* Resume Upload */}
                    <SectionTitle number="03">
                        RESUME / CV
                    </SectionTitle>

                    <div className="rounded-2xl border border-dashed border-ink/10 bg-[#f6f5f1] p-5 transition hover:border-ink/30 hover:bg-ink/5 sm:p-7">

                        <input
                            id="career-resume"
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={handleResume}
                            className="hidden"
                        />

                        {!resume ? (
                            <label
                                htmlFor="career-resume"
                                className="flex cursor-pointer flex-col items-center text-center"
                            >
                                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink/5 text-ink transition hover:scale-105">
                                    <UploadCloud size={28} />
                                </span>

                                <strong className="mt-4 text-sm font-semibold text-[#19191b]">
                                    Upload your resume
                                </strong>

                                <span className="mt-2 text-[11px] text-[#9a9a9e]">
                                    Drag your file here or browse files
                                </span>

                                <span className="mt-1 text-[10px] text-[#9a9a9e]">
                                    PDF or DOC/DOCX · Maximum 5 MB
                                </span>

                                <span className="mt-4 rounded-lg bg-ink px-5 py-2.5 text-[10px] font-semibold text-white transition hover:bg-[#363438]">
                                    Browse Files
                                </span>
                            </label>
                        ) : (
                            <div className="flex items-center gap-3 rounded-xl border border-ink/10 bg-white p-4">
                                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink/5 text-ink">
                                    <FileText size={23} />
                                </span>

                                <div className="min-w-0 flex-1">
                                    <strong className="block truncate text-xs text-[#19191b]">
                                        {resume.name}
                                    </strong>
                                    <span className="mt-1 block text-[10px] text-[#9a9a9e]">
                                        {(resume.size / 1024 / 1024).toFixed(2)} MB
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    onClick={removeResume}
                                    aria-label="Remove resume"
                                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-red-50 text-red-500 transition hover:bg-red-100"
                                >
                                    <X size={17} />
                                </button>
                            </div>
                        )}
                    </div>

                    {resumeError && (
                        <p className="mt-3 text-xs font-medium text-red-500">
                            {resumeError}
                        </p>
                    )}

                    {error && (
                        <p className="mt-3 text-xs font-medium text-red-500">
                            {error}
                        </p>
                    )}

                    {/* Consent */}
                    <div className="mt-7 rounded-xl bg-[#f6f5f1] p-4">
                        <label className="flex cursor-pointer items-start gap-3">
                            <input
                                type="checkbox"
                                required
                                className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
                            />

                            <span className="text-[11px] leading-6 text-[#66666a]">
                                I confirm that the information provided is accurate and
                                consent to StackFlora using it to review my application.
                            </span>
                        </label>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-[#19191b] px-7 py-4 text-xs font-semibold tracking-wide text-white shadow-[0_12px_30px_rgba(33,27,57,0.16)] transition duration-300 hover:-translate-y-1 hover:bg-[#363438] hover:shadow-[0_15px_35px_rgba(109,40,217,0.2)]"
                    >
                        Submit Application
                        <ArrowUpRight size={18} />
                    </button>

                    <p className="mt-4 text-center text-[10px] leading-6 text-[#9a9a9e]">
                        Your application details are handled in this browser session.
                    </p>
                </form>
            )}
        </div>
    );
}
