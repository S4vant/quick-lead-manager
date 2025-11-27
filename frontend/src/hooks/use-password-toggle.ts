"use client"

import { useState } from "react"

export function usePasswordToggle() {
  const [hidden, setHidden] = useState(true)
  const toggle = () => setHidden((v) => !v)

  return { hidden, toggle }
}
