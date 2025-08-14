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
import type { ArticleRow } from "@/lib/articles"
import { supabase } from "@/lib/supabase"

export default function AdminPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [articles, setArticles] = useState<ArticleRow[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { user, loading: authLoading, signOut } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !user) router.push("/login?redirect=/admin")
  }, [user, authLoading, router])

  useEffect(() => {
    async function loadArticles() {
      if (!user) return
      
      setLoading(true)
      setError(null)
      
      try {
        console.log('AdminPage - Loading articles...')
        const { data, error } = await supabase
          .from("articles")
          .select("*")
          .order("created_at", { ascending: false })
        
        if (error) {
          console.error('AdminPage - Error loading articles:', error)
          setError(`글 목록을 불러오는 중 오류가 발생했습니다: ${error.message}`)
          return
        }
        
        console.log('AdminPage - Articles loaded:', data)
        if (data) {
          setArticles(data as ArticleRow[])
          console.log('AdminPage - Articles count:', data.length)
          // 각 글의 상세 정보 로깅
          data.forEach((article, index) => {
            console.log(`AdminPage - Article ${index + 1}:`, {
              id: article.id,
              title: article.title,
              is_published: article.is_published,
              created_at: article.created_at
            })
          })
        } else {
          setArticles([])
          console.log('AdminPage - No articles found')
        }
      } catch (error) {
        console.error('AdminPage - Unexpected error loading articles:', error)
        setError('글 목록을 불러오는 중 예상치 못한 오류가 발생했습니다.')
      } finally {
        setLoading(false)
      }
    }
    
    loadArticles()
  }, [user])

  const handleTogglePublish = async (id: string, current: boolean) => {
    const { data, error } = await supabase
      .from("articles")
      .update({ is_published: !current })
      .eq("id", id)
      .select("*")
      .single()
    if (!error && data) {
      setArticles((prev) => prev.map((a) => (a.id === id ? (data as ArticleRow) : a)))
    }
  }

  const handleDeleteArticle = async (id: string) => {
    const { error } = await supabase.from("articles").delete().eq("id", id)
    if (!error) setArticles((prev) => prev.filter((a) => a.id !== id))
  }

  const getStatusColor = (isPublished: boolean) => {
    return isPublished
      ? "bg-green-100 text-green-800 border-green-200"
      : "bg-yellow-100 text-yellow-800 border-yellow-200"
  }

  const getStatusText = (isPublished: boolean) => (isPublished ? "게시됨" : "초안")

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-foreground mx-auto mb-4"></div>
          <p className="text-muted-foreground">인증 확인 중...</p>
        </div>
      </div>
    )
  }

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      (article.title ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (article.category ?? "").toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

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
            <Button variant="outline" onClick={async () => { await signOut(); router.push("/login") }} className="flex items-center gap-2">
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

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2">
                <div className="text-red-600 font-medium">오류 발생</div>
                <span className="text-red-600 text-sm">{error}</span>
              </div>
            </div>
          )}

          {/* Articles Table */}
          <Card>
            <CardHeader>
              <CardTitle>글 목록</CardTitle>
              <CardDescription>
                {loading ? "글 목록을 불러오는 중..." : `총 ${articles.length}개의 글`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto mb-4"></div>
                  <p className="text-muted-foreground">글 목록을 불러오는 중...</p>
                </div>
              ) : articles.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-muted-foreground mb-4">
                    <p className="text-lg font-medium mb-2">아직 작성된 글이 없습니다</p>
                    <p className="text-sm">첫 번째 블로그 글을 작성해보세요!</p>
                  </div>
                  <Button asChild>
                    <Link href="/admin/new-article" className="flex items-center gap-2">
                      <Plus className="h-4 w-4" />
                      새 글 작성하기
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredArticles.map((article) => (
                    <div
                      key={article.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-medium">{article.title}</h3>
                          <Badge className={getStatusColor(article.is_published)}>{getStatusText(article.is_published)}</Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{article.category ?? "기타"}</span>
                          <span>조회수 {article.views ?? 0}</span>
                          <span>작성일 {new Date(article.created_at).toISOString().slice(0,10)}</span>
                        </div>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" aria-label="글 관리 메뉴">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link 
                              href={`/admin/${article.id}?title=${encodeURIComponent(article.title)}&content=${encodeURIComponent(article.content)}&description=${encodeURIComponent(article.description || '')}&category=${encodeURIComponent(article.category || '')}&is_published=${article.is_published}&created_at=${article.created_at}&views=${article.views || 0}`} 
                              className="flex items-center gap-2"
                            >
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
                          <DropdownMenuItem onClick={() => handleTogglePublish(article.id, article.is_published)}>
                            {article.is_published ? "비공개로 전환" : "게시하기"}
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
              )}

              {!loading && articles.length > 0 && filteredArticles.length === 0 && (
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
