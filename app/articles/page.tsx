import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase"
import type { ArticleRow } from "@/lib/articles"
import AdSenseBanner from "@/components/adsense-banner"

export const revalidate = 0
export const dynamic = "force-dynamic"

export default async function ArticlesPage() {
	let articles: ArticleRow[] = []
	let allArticles: ArticleRow[] = []
	let error: Error | null = null
	
	try {
		console.log('ArticlesPage - Fetching all articles from database...')
		
		// 데이터베이스에서 모든 글을 가져온 후 published = true인 글만 필터링
		const { data: allArticles, error } = await supabase
			.from('articles')
			.select('*')
			.order('created_at', { ascending: false })

		if (error) {
			console.error('ArticlesPage - Error fetching articles:', error)
			throw error
		}

		console.log('ArticlesPage - All articles from DB:', allArticles)
		console.log('ArticlesPage - Total articles count:', allArticles?.length || 0)

		// published = true인 글만 필터링
		const publishedArticles = allArticles?.filter(article => article.published === true) || []
		console.log('ArticlesPage - Published articles count:', publishedArticles.length)
		console.log('ArticlesPage - Published articles:', publishedArticles.map(a => ({ id: a.id, title: a.title, published: a.published })))
		
		// 각 글의 상태 로깅
		if (allArticles && allArticles.length > 0) {
			allArticles.forEach((article, index) => {
				console.log(`ArticlesPage - Article ${index + 1}:`, {
					id: article.id,
					title: article.title,
					published: article.published
				})
			})
		}

		// articles 변수에 publishedArticles 할당
		articles = publishedArticles
		
	} catch (err) {
		console.error('ArticlesPage - Error fetching articles:', err)
		error = err instanceof Error ? err : new Error('Unknown error')
	}
	
	return (
		<div className="py-16">
			<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-12">
					<h1 className="text-4xl font-bold text-foreground mb-4">모든 글</h1>
					<p className="text-lg text-muted-foreground">게시된 모든 블로그 글을 확인하세요</p>
				</div>

				{/* Google AdSense 광고 */}
				<AdSenseBanner />

				{error ? (
					<div className="text-center py-12">
						<div className="text-red-600 mb-4">
							<p className="text-lg font-medium mb-2">글을 불러오는 중 오류가 발생했습니다</p>
							<p className="text-sm">{error.message}</p>
						</div>
						<Button asChild variant="outline">
							<Link href="/admin">관리자 페이지로 이동</Link>
						</Button>
					</div>
				) : articles.length > 0 ? (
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
								<p>📝 글 작성 후 "게시하기" 버튼을 클릭하면 Articles 페이지에 표시됩니다</p>
								<p>💡 초안으로 저장하면 나중에 수정할 수 있습니다</p>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	)
}
