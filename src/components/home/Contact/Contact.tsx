"use client";

import { FormEvent, useState } from "react";
import { useTranslations } from "next-intl";
import Reveal from "@/components/animations/Reveal";
import GSAPAnimations from "@/components/animations/gsap";
import "./_Contact.scss";

const Contact = () => {
    const t = useTranslations("contact");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
        // Honeypot field: hidden from users, bots tend to fill it
        website: "",
    });

    const [isSending, setIsSending] = useState(false);

    const [status, setStatus] = useState<
        "idle" | "success" | "error"
    >("idle");

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement
        >
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setStatus("idle");
    };

    const handleSubmit = async (
        e: FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (isSending) return;

        setIsSending(true);
        setStatus("idle");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message ||
                    "Failed to send message."
                );
            }

            setStatus("success");

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
                website: "",
            });

        } catch (error) {
            console.error(
                "Contact form error:",
                error
            );

            setStatus("error");

        } finally {
            setIsSending(false);
        }
    };

    return (
        <>
            <GSAPAnimations />
            <section
                id="contact"
                className="portfolio-contact"
            >

                <div className="portfolio-contact-content">

                    {/* Section Heading */}
                    <div className="sec_head">

                        <span className="badge letters-line">
                            {t("intro")}
                        </span>
                        <Reveal  animation="fade-up">
                            <h2 className="portfolio-contact-title fsz-60 fw-400 mt-3">
                                {t("titleFirst")}{" "}
                                <span className="txt_gradient">
                                    {t("titleHighlight")}
                                </span>
                            </h2>
                        </Reveal>

                    </div>

                    {/* Contact Form */}
                    <Reveal  animation="zoom-in">
                        <form
                            className="portfolio-contact-form"
                            onSubmit={handleSubmit}
                        >

                            {/* Honeypot (anti-spam): visually hidden, skipped by keyboard and screen readers */}
                            <input
                                type="text"
                                name="website"
                                value={formData.website}
                                onChange={handleChange}
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                className="portfolio-contact-honeypot"
                            />

                            <div className="row">

                                {/* Name */}
                                <div className="col-lg-6">

                                    <div className="portfolio-contact-field">

                                        <span className="portfolio-contact-field-icon">
                                            <i className="fa-regular fa-user"></i>
                                        </span>

                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder={t("name")}
                                            required
                                            disabled={isSending}
                                        />

                                    </div>

                                </div>

                                {/* Email */}
                                <div className="col-lg-6">

                                    <div className="portfolio-contact-field">

                                        <span className="portfolio-contact-field-icon">
                                            <i className="fa-regular fa-envelope"></i>
                                        </span>

                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder={t("email")}
                                            required
                                            disabled={isSending}
                                        />

                                    </div>

                                </div>

                                {/* Subject */}
                                <div className="col-lg-12">

                                    <div className="portfolio-contact-field">

                                        <span className="portfolio-contact-field-icon">
                                            <i className="fa-regular fa-tag"></i>
                                        </span>

                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            placeholder={t("subject")}
                                            required
                                            disabled={isSending}
                                        />

                                    </div>

                                </div>

                                {/* Message */}
                                <div className="col-lg-12">

                                    <div className="portfolio-contact-field portfolio-contact-field-message">

                                        <span className="portfolio-contact-field-icon">
                                            <i className="fa-regular fa-message"></i>
                                        </span>

                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={5}
                                            placeholder={t("message")}
                                            required
                                            disabled={isSending}
                                        />

                                    </div>

                                </div>

                                {/* Submit */}
                                <div className="col-lg-12">

                                    <div className="portfolio-contact-submit mb-3">

                                        <button
                                            type="submit"
                                            className="butn gradient_butn hvr-txt-trans px-5"
                                            disabled={isSending}
                                        >
                                            <div className="txt" data-text={t("send")}>
                                                <span>
                                                    {isSending
                                                        ? t("sending")
                                                        : t("send")}
                                                </span>
                                            </div>


                                        </button>

                                    </div>

                                </div>

                                {/* Success Message */}
                                {status === "success" && (
                                    <div className="col-lg-12">

                                        <div className="portfolio-contact-status success">
                                            {t("success")}
                                        </div>

                                    </div>
                                )}

                                {/* Error Message */}
                                {status === "error" && (
                                    <div className="col-lg-12">

                                        <div className="portfolio-contact-status error">
                                            {t("error")}
                                        </div>

                                    </div>
                                )}

                            </div>

                        </form>
                    </Reveal>

                </div>

            </section>
        </>
    );
};

export default Contact;