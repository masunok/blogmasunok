"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, LogOut } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"

// Mock data for admin
const adminArticles = [
  {
    id: 1,
    title: "React 18의 새로운 기능들",
    status: "published",
    category: "React",
    views: 1250,
    date: "2025-01-10",
    lastModified: "2025-01-10",
  },
  {
    id: 2,
    title: "Next.js App Router 완벽 가이드",
    status: "published",
    category: "Next.js",
    views: 890,
    date: "2025-01-08",
    lastModified: "2025-01-09",
  },
  {
    id: 3,
    title: "TypeScript 고급 타입 시스템",
    status: "draft",
    category: "TypeScript",
    views: 0,
    date: "2025-01-05",
    lastModified: "2025-01-07",
  },
  {
    id: 4,
    title: "효과적인 코드 리뷰 방법",
    status: "published",
    category: "개발 문화",
    views: 567,
    date: "2025-01-03",
    lastModified: "2025-01-03",
  },
]

export default function AdminPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [articles, setArticles] = useState(adminArticles)
  const { user, loading, signOut } = useAuth()
  const router = useRouter()

  useEffect(() => {
    // 로그인되지 않은 경우 로그인 페이지로 리다이렉트
    if (!loading && !user) {
      router.push("/login?redirect=/admin")
    }
  }, [user, loading, router])

  const handleLogout = async () => {
    await signOut()
    router.push("/login")
  }

  // 로딩 중이거나 로그인되지 않은 경우 로딩 표시
  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-foreground mx-auto mb-4"></div>
          <p className="text-muted-foreground">인증 확인 중...</p>
        </div>
      </div>
    )
  }

  const filteredArticles = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleDeleteArticle = (id: number) => {
    setArticles(articles.filter((article) => article.id !== id))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800 border-green-200"
      case "draft":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "published":
        return "게시됨"
      case "draft":
        return "초안"
      default:
        return status
    }
  }

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">글 관리</h1>
            <p className="text-muted-foreground mt-2">블로그 글을 작성하고 관리하세요</p>
            <p className="text-sm text-muted-foreground mt-1">로그인: {user.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <Button asChild>
              <Link href="/admin/new-article" className="flex items-center gap-2">
                <Plus className="h-4 w-4" />새 글 작성
              </Link>
            </Button>
            <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2">
              <LogOut className="h-4 w-4" />
              로그아웃
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {/* Search and Filter */}
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="글 제목이나 카테고리로 검색..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button asChild>
              <Link href="/admin/new-article">새 글 작성</Link>
            </Button>
          </div>

          {/* Articles Table */}
          <Card>
            <CardHeader>
              <CardTitle>글 목록</CardTitle>
              <CardDescription>모든 블로그 글을 관리하세요</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredArticles.map((article) => (
                  <div
                    key={article.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-medium">{article.title}</h3>
                        <Badge className={getStatusColor(article.status)}>{getStatusText(article.status)}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{article.category}</span>
                        <span>조회수 {article.views}</span>
                        <span>작성일 {article.date}</span>
                        <span>수정일 {article.lastModified}</span>
                      </div>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/articles/${article.id}`} className="flex items-center gap-2">
                            <Eye className="h-4 w-4" />
                            보기
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/admin/edit/${article.id}`} className="flex items-center gap-2">
                            <Edit className="h-4 w-4" />
                            수정
                          </Link>
                        </DropdownMenuItem>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                              <Trash2 className="h-4 w-4 mr-2" />
                              삭제
                            </DropdownMenuItem>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>글을 삭제하시겠습니까?</AlertDialogTitle>
                              <AlertDialogDescription>
                                이 작업은 되돌릴 수 없습니다. 글이 영구적으로 삭제됩니다.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>취소</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDeleteArticle(article.id)}>
                                삭제
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))}
              </div>

              {filteredArticles.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">검색 결과가 없습니다.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
