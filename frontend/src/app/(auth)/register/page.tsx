"use client"

import { GalleryVerticalEnd } from "lucide-react"
import Image from "next/image"
import { RegisterForm } from "@/components/forms/register-form"

export default function RegisterPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <Image
          src="/login.jpg"
          alt="Изображение"
          priority
          fill={true}
          className="min-h-screen w-full"
        />
      </div>
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
              <GalleryVerticalEnd className="size-4" />
            </div>
            <p className="text-lg font-semibold">Quick Lead Manager</p>
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <RegisterForm />
        </div>
      </div>
    </div>
  )
}
