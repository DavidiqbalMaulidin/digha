'use client'

import { motion } from 'framer-motion'
import type { CV } from '@/lib/types'

interface CVPreviewProps {
  data: CV['content'] | null
  showWatermark?: boolean
}

export function CVPreview({ data, showWatermark }: CVPreviewProps) {
  if (!data) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        CV preview will appear here
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="relative bg-white text-black p-12 rounded-xl min-h-[1000px] shadow-2xl overflow-hidden"
    >
      {showWatermark && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-7xl font-bold opacity-5 transform -rotate-45">
            DIGHA AI - FREE VERSION
          </div>
        </div>
      )}

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center border-b-2 border-amber-600 pb-6 mb-6">
          <h1 className="text-4xl font-bold text-amber-600">{data.name || 'Your Name'}</h1>
          <p className="text-lg text-gray-600 mt-1">{data.role || 'Professional'}</p>
          <p className="text-sm text-gray-500 mt-2">
            {[data.contact.email, data.contact.phone, data.contact.location]
              .filter(Boolean)
              .join(' • ')}
          </p>
        </div>

        {/* Professional Summary */}
        {data.summary && (
          <section className="mb-6">
            <h2 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-2">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm">{data.summary}</p>
          </section>
        )}

        {/* Skills */}
        {data.skills && data.skills.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-2">
              Skills
            </h2>
            <p className="text-gray-700 text-sm">{data.skills.join(' • ')}</p>
          </section>
        )}

        {/* Experience */}
        {data.experience && data.experience.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-3">
              Experience
            </h2>
            <div className="space-y-4">
              {data.experience.map((exp, i) => (
                <div key={i}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-gray-800">{exp.position}</h3>
                    <span className="text-xs text-gray-500">{exp.duration}</span>
                  </div>
                  <p className="text-sm text-gray-600 italic">{exp.company}</p>
                  <ul className="mt-2 space-y-1 ml-4">
                    {exp.description.map((desc, j) => (
                      <li key={j} className="text-xs text-gray-700 list-disc">
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education && data.education.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-3">
              Education
            </h2>
            <div className="space-y-3">
              {data.education.map((edu, i) => (
                <div key={i}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-gray-800">
                      {edu.degree} in {edu.field}
                    </h3>
                    <span className="text-xs text-gray-500">{edu.year}</span>
                  </div>
                  <p className="text-sm text-gray-600">{edu.school}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </motion.div>
  )
}
