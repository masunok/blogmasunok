"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const router = useRouter()
  const { user, signOut } = useAuth()

  const handleAdminClick = (e: React.MouseEvent) => {
    e.preventDefault()
    
    if (user) {
      // 로그인된 경우 admin 페이지로 이동
      router.push("/admin")
    } else {
      // 로그인되지 않은 경우 로그인 페이지로 이동
      router.push("/login?redirect=/admin")
    }
  }

  const handleLogout = async () => {
    await signOut()
    router.push("/")
  }

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Articles", href: "/articles" },
    { name: "Admin", href: "#", onClick: handleAdminClick },
  ]

  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Title */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-bold text-foreground hover:text-muted-foreground transition-colors">
              개발 강사 마선옥의 블로그
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              item.onClick ? (
                <button
                  key={item.name}
                  onClick={item.onClick}
                  className="text-foreground hover:text-muted-foreground px-3 py-2 text-sm font-medium transition-colors bg-transparent border-none cursor-pointer"
                >
                  {item.name}
                </button>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-foreground hover:text-muted-foreground px-3 py-2 text-sm font-medium transition-colors"
                >
                  {item.name}
                </Link>
              )
            ))}
            {user && (
              <Button variant="outline" size="sm" onClick={handleLogout}>
                로그아웃
              </Button>
            )}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 border-t border-border">
              {navigation.map((item) => (
                item.onClick ? (
                  <button
                    key={item.name}
                    onClick={(e) => {
                      item.onClick?.(e)
                      setIsMenuOpen(false)
                    }}
                    className="text-foreground hover:text-muted-foreground block px-3 py-2 text-base font-medium transition-colors bg-transparent border-none cursor-pointer w-full text-left"
                  >
                    {item.name}
                  </button>
                ) : (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-foreground hover:text-muted-foreground block px-3 py-2 text-base font-medium transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )
              ))}
              {user && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => {
                    handleLogout()
                    setIsMenuOpen(false)
                  }}
                  className="w-full justify-start"
                >
                  로그아웃
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
