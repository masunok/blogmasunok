"use client"

import { createContext, useContext, useEffect, useState } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'

interface AuthContextType {
  user: User | null
  session: Session | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signUp: (email: string, password: string) => Promise<{ error: any }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(false) // 초기 로딩을 false로 설정
  const [isAuthenticated, setIsAuthenticated] = useState(false) // 추가 인증 상태 관리
  const [sessionId] = useState(() => Math.random().toString(36).substring(2)) // 각 탭마다 고유한 세션 ID
  const [parentTabId] = useState(() => {
    // 클라이언트 사이드에서만 localStorage 접근
    if (typeof window !== 'undefined') {
      // 부모 탭 ID를 생성하거나 기존 것을 가져옴
      const existingParentId = localStorage.getItem('parentTabId')
      if (existingParentId) {
        return existingParentId
      }
      const newParentId = Math.random().toString(36).substring(2)
      localStorage.setItem('parentTabId', newParentId)
      return newParentId
    }
    // 서버 사이드에서는 임시 ID 반환
    return Math.random().toString(36).substring(2)
  })
  const [isTabClone] = useState(() => {
    // 클라이언트 사이드에서만 실행
    if (typeof window !== 'undefined') {
      // 현재 URL이 admin 페이지이고, 부모 탭 ID가 이미 존재하는지 확인
      const isAdminPage = window.location.pathname.startsWith('/admin')
      const hasExistingParent = localStorage.getItem('parentTabId')
      
      // window.name을 활용한 탭 복제 감지
      if (window.name === '') {
        // 새 창/탭으로 간주
        window.name = `tab_${Date.now()}_${Math.random().toString(36).substring(2)}`
        // 새 창/탭에서 admin 페이지 접근 시에만 true 반환
        // 이는 새 창/탭에서 기존 세션을 사용하지 못하게 하기 위함
        return isAdminPage && hasExistingParent
      } else {
        // 기존 창/탭으로 간주
        return false
      }
    }
    // 서버 사이드에서는 false 반환
    return false
  })

  useEffect(() => {
    // 클라이언트 사이드에서만 실행
    if (typeof window === 'undefined') return

    // 자동 세션 복원을 하지 않음 - 초기 로딩 시 로그아웃 상태로 시작
    // 사용자가 명시적으로 로그인할 때만 인증 상태 설정
    
    // 새 창/탭에서 admin 페이지 접근 시 즉시 로그아웃 처리
    if (isTabClone) {
      console.log('New window/tab detected, checking authentication status')
      // 기존 세션 정보는 삭제하지 않고, 단순히 로그인 상태만 확인
      // 새 창/탭에서는 자동으로 로그아웃 상태가 됨
      
      // 새 창/탭에서는 기존 세션을 사용하지 못하게 함
      // 하지만 기존 탭의 세션은 영향받지 않음
      setIsAuthenticated(false)
      setUser(null)
      setSession(null)
    }
    
    // 인증 상태 변경 감지 (로그인/로그아웃 시에만)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state change:', event, session?.user?.email)
        
        if (event === 'SIGNED_IN' && session) {
          setSession(session)
          setUser(session.user)
          setIsAuthenticated(true)
          
          // 현재 탭의 세션 ID를 localStorage에 저장
          localStorage.setItem('currentSessionId', sessionId)
          localStorage.setItem('sessionTimestamp', Date.now().toString())
          
          // 부모 탭 ID도 함께 저장 (탭 복제 시 식별용)
          localStorage.setItem('parentTabId', parentTabId)
        } else if (event === 'SIGNED_OUT' || event === 'TOKEN_REFRESHED') {
          setSession(null)
          setUser(null)
          setIsAuthenticated(false)
          
          // 세션 정보 제거
          localStorage.removeItem('currentSessionId')
          localStorage.removeItem('sessionTimestamp')
          // 부모 탭 ID는 유지 (다른 탭에 영향 주지 않음)
        }
        
        setLoading(false)
      }
    )

    // 페이지 포커스 시 인증 상태 재확인
    const handleFocus = () => {
      if (isAuthenticated) {
        // 인증된 상태에서 페이지 포커스 시 세션 유효성 재확인
        checkSessionValidity()
      }
    }

    // 페이지 가시성 변경 시 인증 상태 재확인
    const handleVisibilityChange = () => {
      if (!document.hidden && isAuthenticated) {
        checkSessionValidity()
      }
    }

    // storage 이벤트 감지 (다른 탭에서의 변경사항)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'currentSessionId' || e.key === 'sessionTimestamp') {
        // 다른 탭에서 세션이 변경되었을 때 현재 탭의 세션 유효성 확인
        if (isAuthenticated) {
          checkSessionValidity()
        }
      }
    }

    // 페이지 언로드 시 세션 정리
    const handleBeforeUnload = () => {
      // 현재 탭의 세션 정보만 제거 (다른 탭은 영향받지 않음)
      if (isAuthenticated) {
        localStorage.removeItem('currentSessionId')
        localStorage.removeItem('sessionTimestamp')
      }
    }

    // 페이지 숨김 시 세션 만료 시간 단축
    const handlePageHide = () => {
      if (isAuthenticated) {
        // 페이지가 숨겨지면 세션 타임스탬프를 더 짧게 설정
        localStorage.setItem('sessionTimestamp', (Date.now() - 25 * 60 * 1000).toString()) // 25분 전으로 설정
      }
    }

    window.addEventListener('focus', handleFocus)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('beforeunload', handleBeforeUnload)
    window.addEventListener('pagehide', handlePageHide)

    return () => {
      subscription.unsubscribe()
      window.removeEventListener('focus', handleFocus)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('beforeunload', handleBeforeUnload)
      window.removeEventListener('pagehide', handlePageHide)
    }
  }, [isAuthenticated, sessionId, parentTabId, isTabClone])

  // 세션 유효성 확인 함수
  const checkSessionValidity = async () => {
    try {
      // 클라이언트 사이드에서만 실행
      if (typeof window === 'undefined') return

      // 현재 탭의 세션 ID가 localStorage의 세션 ID와 일치하는지 확인
      const storedSessionId = localStorage.getItem('currentSessionId')
      const storedTimestamp = localStorage.getItem('sessionTimestamp')
      const storedParentTabId = localStorage.getItem('parentTabId')
      
      // 부모 탭 ID가 일치하지 않으면 새 창/탭으로 간주
      // 하지만 기존 탭의 세션을 끊지 않음
      if (!storedParentTabId || storedParentTabId !== parentTabId) {
        console.log('Parent tab ID mismatch (new window/tab), but keeping existing session')
        // 새 창/탭에서는 로그인 상태가 아니므로 여기서는 아무것도 하지 않음
        return
      }
      
      // window.name 기반 추가 검증
      if (window.name === '' || !window.name.startsWith('tab_')) {
        console.log('Invalid window name (new window/tab), but keeping existing session')
        // 새 창/탭에서는 로그인 상태가 아니므로 여기서는 아무것도 하지 않음
        return
      }
      
      if (!storedSessionId || storedSessionId !== sessionId) {
        console.log('Session ID mismatch, signing out')
        await signOut()
        return
      }

      // 세션 타임스탬프 확인 (30분 이상 지났으면 만료)
      if (storedTimestamp) {
        const timestamp = parseInt(storedTimestamp)
        const now = Date.now()
        const thirtyMinutes = 30 * 60 * 1000 // 30분
        
        if (now - timestamp > thirtyMinutes) {
          console.log('Session timestamp expired, signing out')
          await signOut()
          return
        }
      }

      const { data: { session }, error } = await supabase.auth.getSession()
      
      if (error || !session) {
        // 세션이 유효하지 않으면 로그아웃 처리
        console.log('Session validation failed, signing out')
        await signOut()
        return
      }

      // 세션 만료 시간 확인
      if (session.expires_at) {
        const expiresAt = new Date(session.expires_at * 1000)
        const now = new Date()
        
        if (now >= expiresAt) {
          console.log('Session expired, signing out')
          await signOut()
          return
        }
      }

      // 세션 타임스탬프 업데이트
      localStorage.setItem('sessionTimestamp', Date.now().toString())
    } catch (error) {
      console.error('Session validation error:', error)
      await signOut()
    }
  }

  const signIn = async (email: string, password: string) => {
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      
      if (data.session) {
        setSession(data.session)
        setUser(data.user)
        setIsAuthenticated(true)
      }
      
      return { error }
    } finally {
      setLoading(false)
    }
  }

  const signUp = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    })
    return { error }
  }

  const signOut = async () => {
    try {
      await supabase.auth.signOut()
      setSession(null)
      setUser(null)
      setIsAuthenticated(false)
    } catch (error) {
      console.error('Sign out error:', error)
    }
  }

  const value = {
    user,
    session,
    loading,
    signIn,
    signUp,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
} 