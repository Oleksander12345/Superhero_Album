// src/core/providers/AppProviders.tsx
import type { ReactNode } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { queryClient } from '../config/queryClient'

type Props = {
  children: ReactNode
}

const AppProviders = ({ children }: Props) => {
  return (
    <QueryClientProvider client={queryClient}>
      {children}

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0f1a2b',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.12)',
          },
        }}
      />
    </QueryClientProvider>
  )
}

export default AppProviders
