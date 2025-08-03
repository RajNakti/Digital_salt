"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/components/providers/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Eye, EyeOff, Upload, User, Mail, Phone, Calendar, Lock, ImageIcon, ArrowLeft } from "lucide-react"
import Link from "next/link"

export function SignupForm() {
  const { signup } = useAuth()
  const { toast } = useToast()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    mobileNumber: "",
    dateOfBirth: "",
    profileImage: null as File | null,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    // First Name validation
    if (!formData.firstName.match(/^[A-Za-z]+$/)) {
      newErrors.firstName = "First name should contain only alphabets"
    }

    // Last Name validation
    if (!formData.lastName.match(/^[A-Za-z]+$/)) {
      newErrors.lastName = "Last name should contain only alphabets"
    }

    // Email validation
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = "Please enter a valid email address"
    }

    // Password validation
    if (!formData.password.match(/^(?=.*[A-Z])(?=.*[!@#$%^&*])(.{6,})$/)) {
      newErrors.password = "Password must be at least 6 characters with 1 capital letter and 1 special character"
    }

    // Mobile number validation
    if (!formData.mobileNumber.match(/^\d{10}$/)) {
      newErrors.mobileNumber = "Mobile number should be exactly 10 digits"
    }

    // Date of birth validation (18+ years)
    if (formData.dateOfBirth) {
      const today = new Date()
      const birthDate = new Date(formData.dateOfBirth)
      let age = today.getFullYear() - birthDate.getFullYear()
      const monthDiff = today.getMonth() - birthDate.getMonth()

      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--
      }

      if (age < 18) {
        newErrors.dateOfBirth = "You must be at least 18 years old"
      }
    }

    // Profile image validation
    if (formData.profileImage) {
      const allowedTypes = ["image/png", "image/jpeg", "image/jpg"]
      if (!allowedTypes.includes(formData.profileImage.type)) {
        newErrors.profileImage = "Profile image must be PNG or JPEG format"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    try {
      const success = await signup(formData)
      if (!success) {
        toast({
          title: "Signup Failed",
          description: "Please check your information and try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target
    if (name === "profileImage" && files) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
      <CardHeader className="text-center">
        <div className="flex items-center justify-between mb-4">
          <Link
            href="/"
            className="flex items-center text-gray-300 hover:text-white transition-colors duration-200"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
        </div>
        <CardTitle className="text-2xl font-bold text-white">Create Account</CardTitle>
        <p className="text-gray-300">Join the DigitalSalt community</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-white flex items-center">
                <User className="h-4 w-4 mr-2" />
                First Name
              </Label>
              <Input
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-cyan-400"
                placeholder="John"
              />
              {errors.firstName && <p className="text-sm text-red-400">{errors.firstName}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-white flex items-center">
                <User className="h-4 w-4 mr-2" />
                Last Name
              </Label>
              <Input
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-cyan-400"
                placeholder="Doe"
              />
              {errors.lastName && <p className="text-sm text-red-400">{errors.lastName}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-white flex items-center">
              <Mail className="h-4 w-4 mr-2" />
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-cyan-400"
              placeholder="john@example.com"
            />
            {errors.email && <p className="text-sm text-red-400">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-white flex items-center">
              <Lock className="h-4 w-4 mr-2" />
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleInputChange}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-cyan-400 pr-10"
                placeholder="••••••••"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent text-gray-400 hover:text-white"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
            {errors.password && <p className="text-sm text-red-400">{errors.password}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="mobileNumber" className="text-white flex items-center">
              <Phone className="h-4 w-4 mr-2" />
              Mobile Number
            </Label>
            <Input
              id="mobileNumber"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={handleInputChange}
              required
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-cyan-400"
              placeholder="1234567890"
            />
            {errors.mobileNumber && <p className="text-sm text-red-400">{errors.mobileNumber}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="dateOfBirth" className="text-white flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Date of Birth
            </Label>
            <Input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleInputChange}
              required
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-cyan-400"
            />
            {errors.dateOfBirth && <p className="text-sm text-red-400">{errors.dateOfBirth}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="profileImage" className="text-white flex items-center">
              <ImageIcon className="h-4 w-4 mr-2" />
              Profile Image
            </Label>
            <div className="flex items-center space-x-2">
              <Input
                id="profileImage"
                name="profileImage"
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                onChange={handleInputChange}
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => document.getElementById("profileImage")?.click()}
                className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white"
              >
                <Upload className="h-4 w-4 mr-2" />
                {formData.profileImage ? formData.profileImage.name : "Choose Image"}
              </Button>
            </div>
            {errors.profileImage && <p className="text-sm text-red-400">{errors.profileImage}</p>}
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white border-0 py-3 text-lg font-semibold"
            disabled={isLoading}
          >
            {isLoading ? "Creating Account..." : "Create Account"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
