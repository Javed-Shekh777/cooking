import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { FiMail, FiMapPin, FiClock, FiSend } from "react-icons/fi";
import RecipieCard from "../components/RecipieCard";
import MailBox from "../components/MailBox";
import { contactUs } from "../features/authSlice";
import { fetchRecommendations } from "../features/recipeSlice";

const enqTypes = ["General", "Support", "Feedback", "Chef Verification", "Other"];

const Contact = () => {
  const dispatch = useDispatch();
  const { recommendRecipes = [] } = useSelector((state) => state.recipe);
  const { loading } = useSelector((state) => state.auth);

  const [contactForm, setContactForm] = useState({
    username: "",
    email: "",
    subject: "",
    enquiryType: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    dispatch(fetchRecommendations({ limit: 4 }));
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!contactForm.username.trim()) nextErrors.username = "Name is required.";
    if (!contactForm.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!contactForm.subject.trim()) nextErrors.subject = "Subject is required.";
    if (!contactForm.enquiryType) nextErrors.enquiryType = "Select an enquiry type.";
    if (!contactForm.message.trim()) nextErrors.message = "Message is required.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    try {
      const result = await dispatch(contactUs(contactForm)).unwrap();
      toast.success(result?.message || "Message sent successfully!");
      setContactForm({
        username: "",
        email: "",
        subject: "",
        enquiryType: "",
        message: "",
      });
    } catch (err) {
      toast.error(err?.message || "Please sign in to send a message.");
    }
  };

  return (
    <main className="min-h-screen">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
            Get in Touch
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
            Contact Cookify
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Have a question about a recipe, chef verification, or feedback on the
            platform? Send us a note and our team will respond promptly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left info card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-[#FFF1EB] to-[#E7F9FD] dark:from-slate-900 dark:to-slate-800 border border-slate-200/70 dark:border-slate-700 p-6 overflow-hidden">
              <img
                src="/profile/Layer.jpg"
                alt="Contact illustration"
                className="w-full h-64 object-cover rounded-2xl mix-blend-multiply dark:mix-blend-normal"
              />
            </div>

            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-6 space-y-5 shadow-sm">
              {[
                { icon: FiMail, label: "Email", value: "support@cookify.app" },
                { icon: FiMapPin, label: "Location", value: "Computer Science Dept., India" },
                { icon: FiClock, label: "Response Time", value: "Within 24 hours" },
              ].map((info) => (
                <div key={info.label} className="flex items-center gap-4">
                  <div className="h-11 w-11 rounded-2xl bg-[#FF6B35]/10 text-[#FF6B35] flex items-center justify-center shrink-0">
                    <info.icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {info.label}
                    </p>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {info.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-6 sm:p-10 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="username" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={contactForm.username}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                  />
                  {errors.username && <p className="text-xs text-rose-500">{errors.username}</p>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                  />
                  {errors.email && <p className="text-xs text-rose-500">{errors.email}</p>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={contactForm.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                  />
                  {errors.subject && <p className="text-xs text-rose-500">{errors.subject}</p>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="enquiryType" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Enquiry Type
                  </label>
                  <select
                    id="enquiryType"
                    name="enquiryType"
                    value={contactForm.enquiryType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                  >
                    <option value="">Select type...</option>
                    {enqTypes.map((eq) => (
                      <option key={eq} value={eq}>
                        {eq}
                      </option>
                    ))}
                  </select>
                  {errors.enquiryType && <p className="text-xs text-rose-500">{errors.enquiryType}</p>}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={contactForm.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 rounded-2xl resize-none bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                />
                {errors.message && <p className="text-xs text-rose-500">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#FF6B35] hover:bg-[#E85A27] disabled:opacity-60 text-white text-sm font-semibold shadow-lg shadow-[#FF6B35]/25 transition-all cursor-pointer"
              >
                <FiSend size={16} />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>

        {recommendRecipes.length > 0 && (
          <div className="mt-20 pt-14 border-t border-slate-200 dark:border-slate-800">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-center text-slate-900 dark:text-white mb-10">
              You May Like These Recipes Too
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendRecipes.slice(0, 4).map((recp) => (
                <RecipieCard
                  key={recp._id}
                  title={recp.title}
                  prepTime={recp.prepTime}
                  cookTime={recp.cookTime}
                  difficultyLevel={recp.difficultyLevel}
                  avgRating={recp.avgRating}
                  showRating={true}
                  link={`/category/${recp?.categoryId}/recipe/${recp?._id}`}
                  imgUrl={recp?.dishImage?.url}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      <MailBox />
    </main>
  );
};

export default Contact;
