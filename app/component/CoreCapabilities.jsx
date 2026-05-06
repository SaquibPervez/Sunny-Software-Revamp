"use client"
import React, { useState, useRef, useEffect } from "react"
import { ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion";
const projects = [
  {
    title: "Research & Strategy",
    image: "/capabilities/1.png",
  },
  {
    title: "Brand Identity",
    image: "/capabilities/2.png",
  },
  {
    title: "UI/UX Design",
    image: "/capabilities/3.png",
  },
  {
    title: "Web Design & Development",
    image: "/capabilities/4.png",
  },
    {
    title: "Mobile Apps",
    image: "/capabilities/5.png",
  },
    {
    title: "Creative Ads",
    image: "/capabilities/6.png",
  },
    {
    title: "SEO & SMM",
    image: "/capabilities/7.png",
  },
]

export function ProjectShowcase() {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [smoothPosition, setSmoothPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef(null)
  const animationRef = useRef(null)

  // LERP (Linear Interpolation) for buttery smooth movement
  useEffect(() => {
    const animate = () => {
      setSmoothPosition((prev) => ({
        x: prev.x + (mousePosition.x - prev.x) * 0.1, // 0.1 = smoothness factor
        y: prev.y + (mousePosition.y - prev.y) * 0.1,
      }))
      animationRef.current = requestAnimationFrame(animate)
    }
    animationRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationRef.current)
  }, [mousePosition])

  const handleMouseMove = (e) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }
  }

  return (
    <section 
    id="capabilities"
      ref={containerRef} 
      onMouseMove={handleMouseMove} 
      className="relative max-w-7xl mx-auto px-6 py-22 font-gilroy overflow-hidden"
    >
       <motion.div
        className="mb-12 text-center flex justify-end"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <p className="text-lg text-[#292929] max-w-xs font-semibold text-start">
          A refined blend of expertise in strategy, design, and technology to create high-performing digital products.
        </p>
      </motion.div>

       <motion.div
        className="mb-12 text-center flex justify-center"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h1 className="text-[3.75rem] text-[#415A77] font-normal tracking-wide font-quantify">
          Core Capabilities
        </h1>
      </motion.div>

      {/* THE FLOATING PREVIEW */}
      <div
        className="pointer-events-none absolute z-50 overflow-hidden rounded-2xl shadow-2xl transition-opacity duration-300 ease-out rotate-[-5deg]"
    style={{
  width: "280px",
  height: "180px",
  transform: `translate3d(${smoothPosition.x + 20}px, ${smoothPosition.y - 450}px, 0)`,
  opacity: isVisible ? 1 : 0,
}}
      >
        <div className="relative w-full h-full">
          {projects.map((project, index) => (
            <img
              key={project.title}
              src={project.image}
              alt={project.title}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${
                hoveredIndex === index ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-110 blur-md"
              }`}
            />
          ))}
        </div>
      </div>

      {/* PROJECT LIST */}
      <div className="max-w-3xl mx-auto border-b border-gray-200">
        {projects.map((project, index) => (
          <div
            key={project.title}
            onMouseEnter={() => { setHoveredIndex(index); setIsVisible(true); }}
            onMouseLeave={() => { setHoveredIndex(null); setIsVisible(false); }}
            className="group relative py-4 cursor-pointer transition-all duration-300"
          >
            <div className="flex items-center justify-center">
                <div className="flex items-center">
                  <h3 className="text-5xl font-medium tracking-tight text-[#B6BBBB] hover:text-[#292929] font-quantify">
                    {project.title}
                  </h3>
                </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}