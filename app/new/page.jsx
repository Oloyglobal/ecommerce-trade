
    'use client'
    import { useState } from "react";
import toast from "react-hot-toast";

    export default function ContactFormPage() {
        const [status, setStatus] = useState(null);

        const handleSubmit = async (e) => {
            e.preventDefault();
            const form = e.target;
            const data = new FormData(form);
        
            try {
            const response = await fetch('https://formspree.io/f/xzzggwgz', {
                method: 'POST',
                body: data,
                headers: {
                'Accept': 'application/json'
                }
            });
        
            if (response.ok) {
                setStatus("Thank you for your message!");
                toast.success("Form submitted succesfully!");

                form.reset();
            } else {
                setStatus("Oops! There was a problem submitting your form.");
            }
            } catch (error) {
            setStatus("Oops! Something went wrong.");
            console.error("Form submission error:", error);
            }
        };
        
        
    return (
        <div className="min-h-screen bg-gray-50">
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Contact Us</h1>
                <p className="text-lg text-gray-600">
                We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </p>
            </div>

            <form method="POST" action="" onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                    </label>
                    <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your first name"
                    />
                </div>

                <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                    </label>
                    <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your last name"
                    />
                </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                    </label>
                    <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                    />
                </div>

                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                    </label>
                    <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+1 (555) 123-4567"
                    />
                </div>
                </div>

                {/* Subject */}
                <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                </label>
                <select
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="support">Customer Support</option>
                    <option value="sales">Sales Question</option>
                    <option value="partnership">Partnership</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                </select>
                </div>

                {/* Message */}
                <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
                    placeholder="Please describe your inquiry in detail..."
                ></textarea>
                </div>



                {/* Submit Button */}
                <div className="pt-4">
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg"
                >
                    Send Message
                </button>
                </div>
                <p>{status}</p>
            </form>

            {/* Contact Information */}
            <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                    <div className="text-2xl mb-2">📧</div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">support@shophub.com</p>
                </div>
                <div>
                    <div className="text-2xl mb-2">📞</div>
                    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-600">+1 (555) 123-4567</p>
                </div>
                <div>
                    <div className="text-2xl mb-2">📍</div>
                    <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                    <p className="text-gray-600">123 Business St, City, State 12345</p>
                </div>
                </div>
            </div>
            </div>
        </div>
        </div>
    )
}

