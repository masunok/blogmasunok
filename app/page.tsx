import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { supabase } from "@/lib/supabase"
import type { ArticleRow } from "@/lib/articles"

export const revalidate = 0
export const dynamic = "force-dynamic"

export default async function HomePage() {
  let articles: ArticleRow[] = []
  let allArticles: ArticleRow[] = []
  let error: Error | null = null
  
  try {
    console.log('HomePage - Fetching all articles from database...')
    
    // 데이터베이스에서 모든 글을 가져온 후 published = true인 글만 필터링
    const { data: allArticles, error } = await supabase
      .from('articles')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('HomePage - Error fetching articles:', error)
      throw error
    }

    console.log('HomePage - All articles from DB:', allArticles)
    console.log('HomePage - Total articles count:', allArticles?.length || 0)

    // published = true인 글만 필터링
    const publishedArticles = allArticles?.filter(article => article.published === true) || []
    console.log('HomePage - Published articles count:', publishedArticles.length)
    console.log('HomePage - Published articles:', publishedArticles.map(a => ({ id: a.id, title: a.title, published: a.published })))
    
    // 각 글의 상태 로깅
    if (allArticles && allArticles.length > 0) {
      allArticles.forEach((article, index) => {
        console.log(`HomePage - Article ${index + 1}:`, {
          id: article.id,
          title: article.title,
          published: article.published
        })
      })
    }

    // articles 변수에 publishedArticles 할당
    articles = publishedArticles
  } catch (err) {
    console.error('HomePage - Error fetching articles:', err)
    error = err instanceof Error ? err : new Error('Unknown error')
  }
  
  return (
    <div className="space-y-3">
      {/* Hero Section */}
      <section className="bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">개발 강사 마선옥의 블로그</h1>
            <p className="mt-4 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
              개발과 교육에 대한 경험과 지식을 나누는 공간입니다. 실무에서 얻은 인사이트와 최신 기술 트렌드를 함께
              탐구해보세요.
            </p>
            <div className="mt-6 flex items-center justify-center gap-x-3">
              <Button asChild size="lg">
                <Link href="/articles">모든 글 보기</Link>
              </Button>
              <Button variant="outline" asChild size="lg">
                <Link href="/about">소개 보기</Link>
              </Button>
            </div>
            <p className="mt-6 text-lg text-muted-foreground">
              최근에 게시된 블로그 글들을 확인해보세요
            </p>
          </div>
        </div>
      </section>

      {/* Published Articles Section */}
      <section className="py-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {articles.length > 0 ? (
            <>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((article) => (
                  <Card key={article.id} className="hover:shadow-lg transition-shadow h-full flex flex-col">
                    <CardHeader className="flex-1">
                      {/* 제목 - 굵고 크게 */}
                      <CardTitle className="text-xl font-bold line-clamp-2 mb-3">
                        {article.title}
                      </CardTitle>
                      
                      {/* 설명 - 보통 크기 */}
                      {article.description && (
                        <CardDescription className="text-base text-muted-foreground line-clamp-3 mb-3">
                          {article.description}
                        </CardDescription>
                      )}
                      
                      {/* 수정일 - 보통 크기 */}
                      <div className="text-sm text-muted-foreground">
                        수정일: {new Date(article.updated_at).toISOString().slice(0,10)}
                      </div>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      {/* 읽기 버튼 - 실선 테두리에 굵게 */}
                      <Button variant="outline" size="sm" asChild className="w-full font-bold">
                        <Link href={`/articles/${article.id}`}>읽기</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="text-center mt-6">
                <Button asChild variant="outline" size="lg">
                  <Link href="/articles">더 많은 글 보기</Link>
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">
                <p className="text-lg font-medium mb-2">아직 게시된 글이 없습니다</p>
                <p className="text-sm">admin 페이지에서 첫 번째 블로그 글을 작성해보세요!</p>
              </div>
              <div className="space-y-3">
                <Button asChild variant="outline" size="lg">
                  <Link href="/admin/new-article" className="flex items-center gap-2">
                    ✍️ 새 글 작성하기
                  </Link>
                </Button>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>📝 글 작성 후 "게시하기" 버튼을 클릭하면 home 페이지에 표시됩니다</p>
                  <p>💡 초안으로 저장하면 나중에 수정할 수 있습니다</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
