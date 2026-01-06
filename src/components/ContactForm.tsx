
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormData } from "@/src/lib/contact.schema";

export function ContactForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
            consent: false,
        },
        mode: "onBlur",
    });

    const onSubmit = () => {
        reset();
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto max-w-xl space-y-6 rounded-lg border p-6 shadow-sm"
            noValidate
        >
            <h2 className="text-2xl font-semibold">Contact Us</h2>
            <div>
                <label htmlFor="name" className="block text-sm font-medium">
                    Full Name
                </label>
                <input
                    id="name"
                    type="text"
                    {...register("name")}
                    className="mt-1 w-full rounded border px-3 py-2"
                    placeholder="Jane Doe"
                />
                {errors.name && (
                    <p id="name-error" className="mt-1 text-sm text-red-600">
                        {errors.name.message}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="email" className="block text-sm font-medium">
                    Email
                </label>
                <input
                    id="email"
                    type="email"
                    {...register("email")}
                    className="mt-1 w-full rounded border px-3 py-2"
                    placeholder="jane@example.com"
                />
                {errors.email && (
                    <p id="email-error" className="mt-1 text-sm text-red-600">
                        {errors.email.message}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="phone" className="block text-sm font-medium">
                    Phone (optional)
                </label>
                <input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    className="mt-1 w-full rounded border px-3 py-2"
                    placeholder="+1 555 123 4567"
                />
                {errors.phone && (
                    <p id="phone-error" className="mt-1 text-sm text-red-600">
                        {errors.phone.message}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="subject" className="block text-sm font-medium">
                    Subject
                </label>
                <input
                    id="subject"
                    type="text"
                    {...register("subject")}
                    className="mt-1 w-full rounded border px-3 py-2"
                    placeholder="How can we help?"
                />
                {errors.subject && (
                    <p id="subject-error" className="mt-1 text-sm text-red-600">
                        {errors.subject.message}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="message" className="block text-sm font-medium">
                    Message
                </label>
                <textarea
                    id="message"
                    rows={6}
                    {...register("message")}
                    className="mt-1 w-full rounded border px-3 py-2"
                    placeholder="Share a bit more detail..."
                />
                {errors.message && (
                    <p id="message-error" className="mt-1 text-sm text-red-600">
                        {errors.message.message}
                    </p>
                )}
            </div>

            <div className="flex items-start gap-2">
                <input
                    id="consent"
                    type="checkbox"
                    {...register("consent")}
                    className="mt-1 h-4 w-4 rounded border"
                />
                <label htmlFor="consent" className="text-sm">
                    I consent to being contacted about my inquiry.
                </label>
            </div>
            {errors.consent && (
                <p id="consent-error" className="mt-1 text-sm text-red-600">
                    {errors.consent.message}
                </p>
            )}

            <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center rounded bg-black px-4 py-2 text-white disabled:opacity-60"
            >
                {isSubmitting ? "Sending..." : "Send Message"}
            </button>
        </form>
    );
}
