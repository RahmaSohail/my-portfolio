import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Github, Linkedin, Twitter } from 'lucide-react';
import emailjs from 'emailjs-com';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    from_name: '', // Exactly matches template variable
    from_email: '', // Exactly matches template variable
    subject: '', // Exactly matches template variable
    message: '' // Exactly matches template variable
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.from_name.trim()) {
      newErrors.from_name = 'Name is required';
    }
    
    if (!formData.from_email.trim()) {
      newErrors.from_email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.from_email)) {
      newErrors.from_email = 'Invalid email format';
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Loading spinner enabled through isSubmitting state
    setIsSubmitting(true);
    
    // EmailJS Credentials
    const SERVICE_ID = "service_sk0pn6o";
    const TEMPLATE_ID = "template_4wcflqq";
    const PUBLIC_KEY = "mxoWiT6m3bUssnWy7";

    try {
      // Sending message directly to Gmail via EmailJS
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        formData,
        PUBLIC_KEY
      );

      // Success toast notification
      toast.success('Message sent successfully!', {
        position: "bottom-right",
        autoClose: 5000,
        theme: "dark",
      });

      // Reset form after successful send
      setFormData({ from_name: '', from_email: '', subject: '', message: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      // Error toast notification
      toast.error('Failed to send message. Please try again.', {
        position: "bottom-right",
        autoClose: 5000,
        theme: "dark",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'rahmasohail70@gmail.com', href: 'mailto:rahma.sohail@example.com' },
    { icon: Phone, label: 'Phone', value: '+92 3264655414', href: 'tel:+92XXXXXXXXX' },
    { icon: MapPin, label: 'Location', value: 'Pakistan', href: null }
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/RahmaSohail', color: '#F8FAFC' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/rahma-sohail-08773236b', color: '#0EA5E9' },
    { icon: Twitter, label: 'Twitter', href: '#', color: '#06B6D4' }
  ];

  return (
    <section className="pt-0 pb-12 max-w-7xl mx-auto px-6 md:px-10" id="contact">
      {/* Header */}
      <div className="text-center mb-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex py-2 px-4 rounded-xl bg-[#14B8A6]/10 border border-[#14B8A6]/20 mb-4"
        >
          <span className="text-[#14B8A6] text-xs font-black uppercase tracking-[0.4em]">Get In Touch</span>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-[#F8FAFC] mb-2"
        >
          Let's Work <span className="bg-gradient-to-r from-[#14B8A6] via-[#D4AF37] to-[#B87333] text-transparent bg-clip-text animate-gradient-x">Together</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[#94A3B8] text-lg max-w-2xl mx-auto mb-2"
        >
          Have a project in mind or want to discuss opportunities? Drop me a message and I'll get back to you as soon as possible.
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Contact Info & Social Links */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-1 space-y-8"
        >
          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-xl font-black uppercase tracking-tight text-[#F8FAFC] mb-6">Contact Information</h3>
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#151515]/40 border border-[#334155] flex items-center justify-center text-[#14B8A6] group-hover:border-[#14B8A6]/50 transition-all duration-300">
                  <item.icon size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-[#E5E7EB] hover:text-[#14B8A6] transition-colors duration-300">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-[#F8FAFC]">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-black uppercase tracking-tight text-[#F8FAFC] mb-6">Follow Me</h3>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="w-12 h-12 rounded-xl bg-[#151515]/40 border border-[#334155] flex items-center justify-center text-[#94A3B8] hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name & Email Row */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="from_name" className="block text-sm font-bold uppercase tracking-wider text-[#94A3B8] mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="from_name"
                  name="from_name"
                  value={formData.from_name}
                  onChange={handleChange}
                  className={`w-full px-6 py-4 rounded-xl bg-[#151515]/40 border ${errors.from_name ? 'border-red-500' : 'border-[#334155]'} text-[#E5E7EB] placeholder-[#64748B] focus:outline-none focus:border-[#14B8A6] transition-all duration-300`}
                  placeholder="John Doe"
                />
                {errors.from_name && <p className="text-red-400 text-xs mt-2">{errors.from_name}</p>}
              </div>

              <div>
                <label htmlFor="from_email" className="block text-sm font-bold uppercase tracking-wider text-[#94A3B8] mb-2">
                  Your Email *
                </label>
                <input
                  type="email"
                  id="from_email"
                  name="from_email"
                  value={formData.from_email}
                  onChange={handleChange}
                  className={`w-full px-6 py-4 rounded-xl bg-[#151515]/40 border ${errors.from_email ? 'border-red-500' : 'border-[#334155]'} text-[#E5E7EB] placeholder-[#64748B] focus:outline-none focus:border-[#14B8A6] transition-all duration-300`}
                  placeholder="john@example.com"
                />
                {errors.from_email && <p className="text-red-400 text-xs mt-2">{errors.from_email}</p>}
              </div>
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className="block text-sm font-bold uppercase tracking-wider text-[#94A3B8] mb-2">
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={`w-full px-6 py-4 rounded-xl bg-[#151515]/40 border ${errors.subject ? 'border-red-500' : 'border-[#334155]'} text-[#E5E7EB] placeholder-[#64748B] focus:outline-none focus:border-[#14B8A6] transition-all duration-300`}
                placeholder="Project Inquiry"
              />
              {errors.subject && <p className="text-red-400 text-xs mt-2">{errors.subject}</p>}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-bold uppercase tracking-wider text-[#94A3B8] mb-2">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                className={`w-full px-6 py-4 rounded-xl bg-[#151515]/40 border ${errors.message ? 'border-red-500' : 'border-[#334155]'} text-[#E5E7EB] placeholder-[#64748B] focus:outline-none focus:border-[#14B8A6] transition-all duration-300 resize-none`}
                placeholder="Tell me about your project..."
              />
              {errors.message && <p className="text-red-400 text-xs mt-2">{errors.message}</p>}
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full md:w-auto px-10 py-5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B87333] text-[#0F172A] font-black uppercase text-xs tracking-[0.2em] shadow-[0_20px_40px_-10px_rgba(212,175,55,0.4)] hover:shadow-[0_20px_50px_-10px_rgba(184,115,51,0.5)] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#0F172A]/30 border-t-[#0F172A] rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send size={16} />
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
