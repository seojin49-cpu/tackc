"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle2 } from "lucide-react"

interface AuthScreensProps {
  onLoginSuccess: () => void
}

type AuthView = "login" | "signup"

export function AuthScreens({ onLoginSuccess }: AuthScreensProps) {
  const [view, setView] = useState<AuthView>("login")

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-primary" />
            </div>
            <span className="text-2xl font-bold text-foreground">TaskFlow</span>
          </div>
          <p className="text-muted-foreground text-sm">
            나만의 할 일 관리
          </p>
        </div>

        {view === "login" ? (
          <LoginForm 
            onLoginSuccess={onLoginSuccess} 
            onGoToSignup={() => setView("signup")} 
          />
        ) : (
          <SignupForm 
            onSignupSuccess={onLoginSuccess}
            onGoToLogin={() => setView("login")} 
          />
        )}
      </div>
    </div>
  )
}

interface LoginFormProps {
  onLoginSuccess: () => void
  onGoToSignup: () => void
}

function LoginForm({ onLoginSuccess, onGoToSignup }: LoginFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate login
    await new Promise(resolve => setTimeout(resolve, 800))
    setIsLoading(false)
    onLoginSuccess()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="login-email">이메일</Label>
        <Input
          id="login-email"
          type="email"
          placeholder="example@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="h-11"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="login-password">비밀번호</Label>
        <Input
          id="login-password"
          type="password"
          placeholder="비밀번호를 입력하세요"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="h-11"
        />
      </div>

      <div className="pt-2 space-y-3">
        <Button 
          type="submit" 
          className="w-full h-11 text-base font-medium"
          disabled={isLoading}
        >
          {isLoading ? "로그인 중..." : "로그인"}
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full h-11 text-base font-medium bg-transparent"
          onClick={onGoToSignup}
        >
          회원가입
        </Button>
      </div>
    </form>
  )
}

interface SignupFormProps {
  onSignupSuccess: () => void
  onGoToLogin: () => void
}

function SignupForm({ onSignupSuccess, onGoToLogin }: SignupFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<{
    email?: string
    password?: string
    confirmPassword?: string
  }>({})

  const validateForm = () => {
    const newErrors: typeof errors = {}

    if (!email) {
      newErrors.email = "이메일을 입력해주세요"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "올바른 이메일 형식이 아니에요"
    }

    if (!password) {
      newErrors.password = "비밀번호를 입력해주세요"
    } else if (password.length < 6) {
      newErrors.password = "비밀번호는 6자 이상이어야 해요"
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "비밀번호 확인을 입력해주세요"
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "비밀번호가 일치하지 않아요"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsLoading(true)
    // Simulate signup
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    onSignupSuccess()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="signup-email">이메일</Label>
        <Input
          id="signup-email"
          type="email"
          placeholder="example@email.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (errors.email) setErrors(prev => ({ ...prev, email: undefined }))
          }}
          aria-invalid={!!errors.email}
          className="h-11"
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="signup-password">비밀번호</Label>
        <Input
          id="signup-password"
          type="password"
          placeholder="6자 이상 입력하세요"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            if (errors.password) setErrors(prev => ({ ...prev, password: undefined }))
          }}
          aria-invalid={!!errors.password}
          className="h-11"
        />
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="signup-confirm">비밀번호 확인</Label>
        <Input
          id="signup-confirm"
          type="password"
          placeholder="비밀번호를 다시 입력하세요"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value)
            if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: undefined }))
          }}
          aria-invalid={!!errors.confirmPassword}
          className="h-11"
        />
        {errors.confirmPassword && (
          <p className="text-sm text-destructive">{errors.confirmPassword}</p>
        )}
      </div>

      <div className="pt-2 space-y-3">
        <Button 
          type="submit" 
          className="w-full h-11 text-base font-medium"
          disabled={isLoading}
        >
          {isLoading ? "가입 중..." : "가입하기"}
        </Button>

        <Button
          type="button"
          variant="ghost"
          className="w-full h-11 text-base font-medium text-muted-foreground"
          onClick={onGoToLogin}
        >
          이미 계정이 있으신가요? 로그인
        </Button>
      </div>
    </form>
  )
}
