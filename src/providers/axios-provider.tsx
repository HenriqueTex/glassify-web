"use client"

import { useEffect, useRef } from "react"
import { setupClientInterceptors } from "@/lib/api-client"

/**
 * Inicializa os interceptors do Axios (token + 401) uma única vez
 * no lado do cliente. Deve ser renderizado perto da raiz da aplicação,
 * dentro de um Client Component boundary.
 */
export function AxiosProvider({ children }: { children: React.ReactNode }) {
  const initialized = useRef(false)

  useEffect(() => {
    if (!initialized.current) {
      setupClientInterceptors()
      initialized.current = true
    }
  }, [])

  return <>{children}</>
}
