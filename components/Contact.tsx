"use client";
import { Link, Link2, Mail, Map, MapPin, Phone, Send } from "lucide-react";
import Container from "./Container";
import { FaLinkedin } from "react-icons/fa";
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: `Portfolio Enquiry: ${formData.subject}`,
          message: formData.message,
          from_name: "Aarohi Modi Portfolio",
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to send message.");
      }

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-30 bg-[var(--contact-bg)] border-b-1 border-white "
    >
      <Container>
        <div className="absolute -top-10 -left-10 w-[420px] h-[300px]">
          <svg
            viewBox="0 0 420 300"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="
        M 0 0
        H 330
        C 350 35, 365 65, 350 105
        C 335 145, 300 165, 265 175
        C 225 187, 215 215, 180 240
        C 145 265, 95 270, 55 250
        C 30 238, 12 220, 0 205
        Z
      "
              fill="#F6B6A8"
            />
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 w-[520px] h-[300px]">
          <svg
            viewBox="0 0 520 300"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="
        M 0 95
        C 55 115, 90 155, 150 155
        C 215 155, 240 125, 300 120
        C 370 112, 420 125, 470 165
        C 500 188, 515 220, 520 255
        L 520 300
        L 0 300
        Z
      "
              fill="#A9D8DA"
            />
          </svg>
        </div>
        <div className="absolute bottom-0 right-0 w-[560px] h-[360px]">
          <svg
            viewBox="0 0 560 360"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="
        M 150 360
        C 145 315, 165 275, 205 245
        C 250 210, 305 195, 360 200
        C 415 205, 455 230, 500 210
        C 530 197, 550 175, 560 155
        L 560 360
        Z
      "
              fill="#F58F7F"
            />
          </svg>
        </div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <p className="text-[#D15D54] font-semibold mb-3">LET'S CONNECT</p>

            <h2 className="text-4xl font-bold text-[var(--contact-heading)]">
              Have a project in <span className="text-[#D15D54]">mind?</span>
            </h2>

            <p className="mt-5 text-[var(--contact-para)] leading-7 max-w-lg">
              I'm always open to discussing new projects, creative ideas or
              opportunities to be part of your vision.
            </p>
            {/* Email Info */}
            <div className="flex gap-4 items-center mt-7">
              <div className="p-3 bg-[#FAE1DC] rounded-lg ">
                <Mail className="text-[#D05D54]" />
              </div>
              <div>
                <h4 className="font-bold text-[var(--contact-heading)]">
                  Email
                </h4>
                <p className="text-[var(--contact-para)]">
                  technicalaarohi@gmail.com
                </p>
              </div>
            </div>
            {/* Phone Info */}
            <div className="flex gap-4 items-center mt-7">
              <div className="p-3 bg-[#DFEADC] rounded-lg ">
                <Phone className="text-[#002B66]" />
              </div>
              <div>
                <h4 className="font-bold text-[var(--contact-heading)]">
                  Phone
                </h4>
                <p className="text-[var(--contact-para)]">7014204179</p>
              </div>
            </div>
            {/* Location Info */}
            <div className="flex gap-4 items-center mt-7">
              <div className="p-3 bg-[#E8DFEC] rounded-lg ">
                <MapPin className="text-[#40009F]" />
              </div>
              <div>
                <h4 className="font-bold text-[var(--contact-heading)]">
                  Location
                </h4>
                <p className="text-[var(--contact-para)]">Gurugram</p>
              </div>
            </div>
            <div>
              <h1 className="mt-10  font-bold text-[var(--contact-heading)]">
                Lets get social
              </h1>
              <div className="flex gap-6 mt-6">
                <a
                  target="_blank"
                  href="https://www.linkedin.com/in/aarohi-modi-5050b8170/"
                >
                  {" "}
                  <div className="flex items-center justify-center bg-white rounded-full shadow-lg w-15 h-15">
                    <FaLinkedin size={30} />
                  </div>
                </a>
                {/* <div className="flex items-center justify-center bg-white rounded-full shadow-lg w-15 h-15">
                  <Link className="text-black" />
                </div>
                <div className="flex items-center justify-center bg-white rounded-full shadow-lg w-15 h-15">
                  <Link className="text-black" />
                </div> */}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm border border-[#F0E2DF]">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
              <div>
                <label className="block mb-2 text-sm font-bold ml-1 text-[var(--contact-heading)]">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#D15D54]"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-bold ml-1 text-[var(--contact-heading)]">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your Email"
                  required
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#D15D54]"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-bold ml-1 text-[var(--contact-heading)]">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your Phone Number"
                  required
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#D15D54]"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-bold ml-1 text-[var(--contact-heading)]">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter your Subject"
                  required
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#D15D54]"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-bold ml-1 text-[var(--contact-heading)]">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows={5}
                  required
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#D15D54] resize-none"
                />
              </div>
              {status.message && (
                <p
                  className={`text-center font-medium ${
                    status.type === "success"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {status.message}
                </p>
              )}
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="py-3 w-full bg-[#E56258] rounded-lg text-[20px] font-bold text-white flex gap-2 justify-center items-center disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Submit"}
                  {!loading && <Send />}
                </button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Contact;
