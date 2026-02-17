'use client'

import { createClient } from '@/lib/supabase/client'

export default function Home() {
  const supabase = createClient()

  const handleGoogleSignIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
  }

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center"
      style={{ 
        backgroundColor: 'var(--color-bg-primary)',
        padding: 'clamp(16px, 3vw, 24px)'
      }}
    >
      <div className="w-full flex flex-col items-center">
        {/* Logo */}
        <h1 
          style={{ 
            fontFamily: 'var(--font-logo)',
            fontSize: 'clamp(48px, 8vw, 72px)',
            fontWeight: 600,
            color: '#ffffff',
            marginBottom: 'clamp(12px, 2vw, 16px)',
            letterSpacing: '-0.02em'
          }}
        >
          markitup
        </h1>
        
        {/* Tagline */}
        <p 
          style={{ 
            fontSize: 'clamp(16px, 3vw, 20px)',
            fontWeight: 400,
            color: 'var(--color-text-tertiary)',
            marginBottom: 'clamp(40px, 6vw, 56px)',
            textAlign: 'center'
          }}
        >
          Your elegant bookmark manager
        </p>

        {/* Sign In Button */}
        <button
          onClick={handleGoogleSignIn}
          className="transition-all"
          style={{
            width: 'clamp(240px, 80vw, 320px)',
            height: 'clamp(48px, 10vw, 56px)',
            backgroundColor: '#ffffff',
            color: '#0a0a0a',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            border: 'none',
            cursor: 'pointer',
            marginBottom: 'clamp(48px, 8vw, 72px)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.02)'
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)'
            e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18">
            <path
              fill="#4285F4"
              d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
            />
            <path
              fill="#34A853"
              d="M9.003 18c2.43 0 4.467-.806 5.956-2.18L12.05 13.56c-.806.54-1.836.86-3.047.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9.003 18z"
            />
            <path
              fill="#FBBC05"
              d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z"
            />
            <path
              fill="#EA4335"
              d="M9.003 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.464.891 11.428 0 9.003 0 5.482 0 2.438 2.017.957 4.958L3.964 7.29c.708-2.127 2.692-3.71 5.036-3.71z"
            />
          </svg>
          Sign in with Google
        </button>

        
        
      </div>
    </div>
  )
}
