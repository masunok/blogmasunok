"use client"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, Save, Eye } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { supabase } from "@/lib/supabase"
import { updateArticle } from "@/lib/articles"
import type { ArticleRow } from "@/lib/articles"

interface PageProps {
  params: Promise<{ id: string }>
}

export default function EditArticlePage({ params }: PageProps) {
  const { id } = use(params)
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  
  const [article, setArticle] = useState<Partial<ArticleRow> | null>(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login?redirect=/admin")
      return
    }

    if (user) {
      loadArticle()
    }
  }, [user, authLoading, router])

  async function loadArticle() {
    setLoading(true)
    setError(null)
    
    try {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("id", id)
        .single()

      if (error) {
        console.error('Error loading article:', error)
        setError(`글을 불러오는 중 오류가 발생했습니다: ${error.message}`)
        return
      }

      if (data) {
        setArticle(data)
        console.log('Article loaded:', data)
      }
    } catch (error) {
      console.error('Unexpected error loading article:', error)
      setError('글을 불러오는 중 예상치 못한 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  async function handleSave() {
    if (!article || !user) return

    setSaving(true)
    setError(null)

    try {
      const updatedArticle = await updateArticle({
        id,
        title: article.title || undefined,
        content: article.content || undefined,
        description: article.description || undefined,
        category: article.category || undefined,
        isPublished: article.is_published
      })

      setArticle(updatedArticle)
      console.log('Article updated successfully:', updatedArticle)
      
      // 성공 메시지 표시 (선택사항)
      // toast.success('글이 성공적으로 저장되었습니다.')
      
    } catch (error: any) {
      console.error('Error updating article:', error)
      setError(`글을 저장하는 중 오류가 발생했습니다: ${error.message}`)
    } finally {
      setSaving(false)
    }
  }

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-foreground mx-auto mb-4"></div>
          <p className="text-muted-foreground">글을 불러오는 중...</p>
        </div>
      </div>
    )
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">글을 찾을 수 없습니다.</p>
          <Button asChild className="mt-4">
            <Link href="/admin">관리자 페이지로 돌아가기</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">글 수정</h1>
            <p className="text-muted-foreground mt-2">블로그 글을 수정하세요</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" asChild>
              <Link href="/admin" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                관리자 페이지로 돌아가기
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link 
                href={`/admin/${id}?title=${encodeURIComponent(article.title || '')}&content=${encodeURIComponent(article.content || '')}&description=${encodeURIComponent(article.description || '')}&category=${encodeURIComponent(article.category || '')}&is_published=${article.is_published}&created_at=${article.created_at}&views=${article.views || 0}`} 
                className="flex items-center gap-2"
              >
                <Eye className="h-4 w-4" />
                미리보기
              </Link>
            </Button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="text-red-600 font-medium">오류 발생</div>
            <span className="text-red-600 text-sm">{error}</span>
          </div>
        )}

        <Card>
          <CardHeader>
            <CardTitle>글 내용</CardTitle>
            <CardDescription>글의 제목, 내용, 설명 등을 수정할 수 있습니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* 제목 */}
            <div className="space-y-2">
              <Label htmlFor="title">제목</Label>
              <Input
                id="title"
                value={article.title || ''}
                onChange={(e) => setArticle(prev => ({ ...prev, title: e.target.value }))}
                placeholder="글 제목을 입력하세요"
              />
            </div>

            {/* 설명 */}
            <div className="space-y-2">
              <Label htmlFor="description">설명 (선택사항)</Label>
              <Textarea
                id="description"
                value={article.description || ''}
                onChange={(e) => setArticle(prev => ({ ...prev, description: e.target.value }))}
                placeholder="글에 대한 간단한 설명을 입력하세요"
                rows={3}
              />
            </div>

            {/* 카테고리 */}
            <div className="space-y-2">
              <Label htmlFor="category">카테고리 (선택사항)</Label>
              <Input
                id="category"
                value={article.category || ''}
                onChange={(e) => setArticle(prev => ({ ...prev, category: e.target.value }))}
                placeholder="카테고리를 입력하세요 (예: 기술, 일상, 리뷰)"
              />
            </div>

            {/* 내용 */}
            <div className="space-y-2">
              <Label htmlFor="content">내용</Label>
              <Textarea
                id="content"
                value={article.content || ''}
                onChange={(e) => setArticle(prev => ({ ...prev, content: e.target.value }))}
                placeholder="글 내용을 입력하세요"
                rows={15}
                className="font-mono"
              />
            </div>

            {/* 게시 상태 */}
            <div className="flex items-center space-x-2">
              <Switch
                id="is_published"
                checked={article.is_published || false}
                onCheckedChange={(checked) => setArticle(prev => ({ ...prev, is_published: checked }))}
              />
              <Label htmlFor="is_published">
                {article.is_published ? (
                  <Badge className="bg-green-100 text-green-800 border-green-200">게시됨</Badge>
                ) : (
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">초안</Badge>
                )}
              </Label>
            </div>

            {/* 저장 버튼 */}
            <div className="flex justify-end">
              <Button onClick={handleSave} disabled={saving} className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                {saving ? '저장 중...' : '저장하기'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
