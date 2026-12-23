import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";

const Resume = () => {
  const education = [
    {
      degree: "Bachelors in Computer Science",
      institution: "Superior University",
      period: "2023 - Present",
      grade: "CGPA: 3.75",
      highlight: true,
    },
    {
      degree: "Intermediate",
      institution: "Aspire College Lahore",
      period: "2019 - 2021",
      grade: "96%",
    },
  ];

  const experience = [
    {
      title: "Frontend Developer",
      company: "Codenzy",
      period: "January 2025 - November 2025",
      type: "Remote",
    },
    {
      title: "Junior Developer",
      company: "Zemalt Pvt Ltd",
      period: "November 2025 - Current",
      current: true,
    },
  ];

  return (
    <section className="pt-0 pb-12 md:pt-0 md:pb-16" id="resume">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex py-2 px-4 rounded-xl bg-[#06B6D4]/10 border border-[#06B6D4]/20 mb-4"
          >
            <span className="text-[#06B6D4] text-xs font-black uppercase tracking-[0.4em]">
              Professional Journey
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-[#F8FAFC] mb-2"
          >
            Resume &{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] via-[#8B5CF6] to-[#00FF9D] text-transparent bg-clip-text animate-gradient-x">
              Experience
            </span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-[#06B6D4]/10 border border-[#06B6D4]/30 flex items-center justify-center">
                <GraduationCap className="text-[#06B6D4]" size={24} />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-[#F8FAFC]">
                Education
              </h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-6 rounded-2xl bg-[#1E293B]/40 border ${edu.highlight ? "border-[#06B6D4]/30" : "border-[#334155]"} hover:border-[#06B6D4]/50 transition-all duration-300 group`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#06B6D4] transition-colors">
                      {edu.degree}
                    </h4>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] bg-[#0F172A]/50 px-3 py-1 rounded-lg">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-[#94A3B8] mb-2">{edu.institution}</p>
                  <p className="text-[#06B6D4] font-bold text-sm">
                    {edu.grade}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-[#06B6D4]/10 border border-[#06B6D4]/30 flex items-center justify-center">
                <Briefcase className="text-[#06B6D4]" size={24} />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-[#F8FAFC]">
                Experience
              </h3>
            </div>

            <div className="space-y-6">
              {experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-6 rounded-2xl bg-[#1E293B]/40 border ${exp.current ? "border-[#06B6D4]/30" : "border-[#334155]"} hover:border-[#06B6D4]/50 transition-all duration-300 group relative`}
                >
                  {exp.current && (
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full bg-[#06B6D4]/20 border border-[#06B6D4]/50 text-[#06B6D4] text-xs font-bold uppercase tracking-wider">
                        Current
                      </span>
                    </div>
                  )}
                  <div className="mb-3">
                    <h4 className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#06B6D4] transition-colors mb-1">
                      {exp.title}
                    </h4>
                    <p className="text-[#94A3B8] mb-2">{exp.company}</p>
                    <div className="flex gap-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                        {exp.period}
                      </span>
                      {exp.type && (
                        <span className="text-xs font-bold uppercase tracking-wider text-[#06B6D4]">
                          • {exp.type}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
