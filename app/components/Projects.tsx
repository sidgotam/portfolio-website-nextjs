"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const projects = [
    {
        title: "AI RAG Chatbot SaaS",
        description: "Upload a .txt or .md document and ask questions — the chatbot answers only from your documents, citing the exact sources it used. FastAPI backend with React/Vite frontend, Gemini/OpenAI support, and an offline fallback that works with no API key.",
        tags: ["FastAPI", "React", "Vite", "Python", "Docker"],
        demo: "#",
        github: "https://github.com/sidgotam/ai-rag-chatbot-saas",
        image: null,
    },
    {
        title: "Next.js + PostgreSQL SaaS Dashboard",
        description: "Production-style SaaS dashboard with JWT auth (register/login, bcrypt-hashed passwords), role-aware project CRUD, and a stats API with stat cards for total, active, done and budget. Next.js 14 + TypeScript + Tailwind, Prisma/PostgreSQL, Docker-ready.",
        tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "JWT", "Docker"],
        demo: "#",
        github: "https://github.com/sidgotam/Next.js-PostgreSQL-SaaS-Dashboard-",
        image: null,
    },
    {
        title: "Nexora Student Hub",
        description: "MERN student hub for Rajkiya Engineering College, Ambedkar Nagar — study resources, campus updates and student information in one place. Live in production and used by students.",
        tags: ["MongoDB", "Express", "React", "Node.js"],
        demo: "https://nexora-student-hub.vercel.app/",
        github: "https://github.com/sidgotam/Nexora-Student-Hub",
        image: null,
    },
    {
        title: "Deepfake Detection System",
        description: "Machine learning system that detects deepfake media with 96% accuracy, using TensorFlow and Grad-CAM for explainable predictions.",
        tags: ["Python", "TensorFlow", "Computer Vision", "Grad-CAM"],
        demo: "#",
        github: "https://github.com/sidgotam/Deepfake-Image-detection",
        image: "/assets/deepfake.png",
    },
    {
        title: "AI Chatbot with Google Gemini API",
        description: "Interactive chatbot leveraging the Google Gemini API for real-time query processing and conversational AI.",
        tags: ["JavaScript", "Python", "Google Gemini API", "AI"],
        demo: "#",
        github: "https://github.com/sidgotam/Chatbot",
        image: "/assets/chatbot.png",
    },
    {
        title: "Sports Council Website, REC Ambedkar Nagar",
        description: "Official website for the Sports Council of Rajkiya Engineering College, Ambedkar Nagar, showcasing council events, teams and sports activities.",
        tags: ["HTML", "CSS", "JavaScript", "GSAP"],
        demo: "https://sportscouncilrecabn.netlify.app/",
        github: "https://github.com/sidgotam/Sports-Council-Website",
        image: "/assets/sport.jpg",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-20 bg-background relative">
            <div className="container px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Featured <span className="text-primary">Projects</span>
                    </h2>
                    <p className="text-text_secondary max-w-2xl mx-auto">
                        Showcasing real-world solutions and technical expertise.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-all hover:-translate-y-1"
                        >
                            <div className="relative h-48 w-full bg-gradient-to-br from-primary/30 to-accent/30">
                                {project.image ? (
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform group-hover:scale-110"
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                                        <span className="text-xl font-bold text-white/90">
                                            {project.title}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-text_secondary text-sm mb-4 line-clamp-3">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-4">
                                    {project.demo !== "#" && (
                                        <Link
                                            href={project.demo}
                                            target="_blank"
                                            className="flex items-center gap-2 text-sm text-white hover:text-primary transition-colors"
                                        >
                                            <ExternalLink size={16} /> Live Demo
                                        </Link>
                                    )}
                                    <Link
                                        href={project.github}
                                        target="_blank"
                                        className="flex items-center gap-2 text-sm text-text_secondary hover:text-white transition-colors"
                                    >
                                        <Github size={16} /> Source Code
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
