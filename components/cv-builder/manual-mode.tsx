'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Plus, Trash2 } from 'lucide-react'
import type { CV } from '@/lib/types'

interface ManualModeProps {
  onSave: (cvData: CV['content']) => void
  initialData?: CV['content']
}

export function ManualMode({ onSave, initialData }: ManualModeProps) {
  const [formData, setFormData] = useState<CV['content']>(
    initialData || {
      name: '',
      role: '',
      summary: '',
      skills: [],
      experience: [],
      education: [],
      contact: {
        email: '',
        phone: '',
        location: '',
      },
    }
  )

  const handleAddExperience = () => {
    setFormData(prev => ({
      ...prev,
      experience: [...prev.experience, { company: '', position: '', duration: '', description: [] }],
    }))
  }

  const handleAddEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [...prev.education, { school: '', degree: '', field: '', year: '' }],
    }))
  }

  const handleAddSkill = () => {
    setFormData(prev => ({
      ...prev,
      skills: [...prev.skills, ''],
    }))
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-8"
      >
        {/* Personal Information */}
        <section className="bg-card rounded-2xl border border-border/50 p-8 backdrop-blur-sm">
          <h2 className="text-2xl font-bold mb-6 text-primary">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="John Doe"
                className="bg-input border-border"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Professional Role</label>
              <Input
                value={formData.role}
                onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                placeholder="Software Engineer"
                className="bg-input border-border"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Professional Summary</label>
              <textarea
                value={formData.summary}
                onChange={(e) => setFormData(prev => ({ ...prev, summary: e.target.value }))}
                placeholder="Brief overview of your professional background..."
                rows={3}
                className="w-full px-4 py-2 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-6 pt-6 border-t border-border/50 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input
                value={formData.contact.email}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  contact: { ...prev.contact, email: e.target.value }
                }))}
                placeholder="email@example.com"
                className="bg-input border-border"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <Input
                value={formData.contact.phone}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  contact: { ...prev.contact, phone: e.target.value }
                }))}
                placeholder="+1 (555) 123-4567"
                className="bg-input border-border"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Location</label>
              <Input
                value={formData.contact.location}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  contact: { ...prev.contact, location: e.target.value }
                }))}
                placeholder="City, Country"
                className="bg-input border-border"
              />
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="bg-card rounded-2xl border border-border/50 p-8 backdrop-blur-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-primary">Skills</h2>
            <Button
              onClick={handleAddSkill}
              size="sm"
              className="bg-primary text-primary-foreground"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Skill
            </Button>
          </div>
          <div className="space-y-3">
            {formData.skills.map((skill, idx) => (
              <div key={idx} className="flex gap-2">
                <Input
                  value={skill}
                  onChange={(e) => {
                    const newSkills = [...formData.skills]
                    newSkills[idx] = e.target.value
                    setFormData(prev => ({ ...prev, skills: newSkills }))
                  }}
                  placeholder="e.g., React, Node.js"
                  className="bg-input border-border"
                />
                <Button
                  onClick={() => {
                    const newSkills = formData.skills.filter((_, i) => i !== idx)
                    setFormData(prev => ({ ...prev, skills: newSkills }))
                  }}
                  variant="outline"
                  size="sm"
                  className="border-border"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="bg-card rounded-2xl border border-border/50 p-8 backdrop-blur-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-primary">Experience</h2>
            <Button
              onClick={handleAddExperience}
              size="sm"
              className="bg-primary text-primary-foreground"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Experience
            </Button>
          </div>
          <div className="space-y-6">
            {formData.experience.map((exp, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-secondary border border-border/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Company</label>
                    <Input
                      value={exp.company}
                      onChange={(e) => {
                        const newExp = [...formData.experience]
                        newExp[idx].company = e.target.value
                        setFormData(prev => ({ ...prev, experience: newExp }))
                      }}
                      placeholder="Company Name"
                      className="bg-input border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Position</label>
                    <Input
                      value={exp.position}
                      onChange={(e) => {
                        const newExp = [...formData.experience]
                        newExp[idx].position = e.target.value
                        setFormData(prev => ({ ...prev, experience: newExp }))
                      }}
                      placeholder="Job Title"
                      className="bg-input border-border"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Duration</label>
                  <Input
                    value={exp.duration}
                    onChange={(e) => {
                      const newExp = [...formData.experience]
                      newExp[idx].duration = e.target.value
                      setFormData(prev => ({ ...prev, experience: newExp }))
                    }}
                    placeholder="Jan 2020 - Dec 2023"
                    className="bg-input border-border"
                  />
                </div>
                <Button
                  onClick={() => {
                    const newExp = formData.experience.filter((_, i) => i !== idx)
                    setFormData(prev => ({ ...prev, experience: newExp }))
                  }}
                  variant="outline"
                  size="sm"
                  className="border-border"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="bg-card rounded-2xl border border-border/50 p-8 backdrop-blur-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-primary">Education</h2>
            <Button
              onClick={handleAddEducation}
              size="sm"
              className="bg-primary text-primary-foreground"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Education
            </Button>
          </div>
          <div className="space-y-4">
            {formData.education.map((edu, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-secondary border border-border/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">School</label>
                    <Input
                      value={edu.school}
                      onChange={(e) => {
                        const newEdu = [...formData.education]
                        newEdu[idx].school = e.target.value
                        setFormData(prev => ({ ...prev, education: newEdu }))
                      }}
                      placeholder="University Name"
                      className="bg-input border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Degree</label>
                    <Input
                      value={edu.degree}
                      onChange={(e) => {
                        const newEdu = [...formData.education]
                        newEdu[idx].degree = e.target.value
                        setFormData(prev => ({ ...prev, education: newEdu }))
                      }}
                      placeholder="B.S., M.A."
                      className="bg-input border-border"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Field of Study</label>
                    <Input
                      value={edu.field}
                      onChange={(e) => {
                        const newEdu = [...formData.education]
                        newEdu[idx].field = e.target.value
                        setFormData(prev => ({ ...prev, education: newEdu }))
                      }}
                      placeholder="Computer Science"
                      className="bg-input border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Graduation Year</label>
                    <Input
                      value={edu.year}
                      onChange={(e) => {
                        const newEdu = [...formData.education]
                        newEdu[idx].year = e.target.value
                        setFormData(prev => ({ ...prev, education: newEdu }))
                      }}
                      placeholder="2023"
                      className="bg-input border-border"
                    />
                  </div>
                </div>
                <Button
                  onClick={() => {
                    const newEdu = formData.education.filter((_, i) => i !== idx)
                    setFormData(prev => ({ ...prev, education: newEdu }))
                  }}
                  variant="outline"
                  size="sm"
                  className="border-border"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Save Button */}
        <Button
          onClick={() => onSave(formData)}
          className="w-full bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/30 py-6 text-lg"
        >
          Save CV
        </Button>
      </motion.div>
    </div>
  )
}
