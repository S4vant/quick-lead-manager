"use client"

import { Button } from "@/components/ui/button"

export function FormLayout({ onSubmit, buttonText, children }: any) {
  return (
    <form className="flex flex-col gap-4" onSubmit={onSubmit}>
      {children}
      <Button type="submit">{buttonText}</Button>
    </form>
  )
}
