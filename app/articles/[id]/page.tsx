import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Calendar, Eye, Edit } from "lucide-react"
import { fetchArticleById, type ArticleRow } from "@/lib/articles"
import AdSenseArticleBottom from "@/components/adsense-article-bottom"

export const revalidate = 0
export const dynamic = "force-dynamic"

interface PageProps { 
	params: Promise<{ id: string }>
	searchParams: Promise<{ admin?: string }>
}

export default async function ArticlePage({ params, searchParams }: PageProps) {
	try {
		const { id } = await params
		const { admin } = await searchParams
		
		console.log('ArticlePage - ID:', id, 'Admin:', admin)
		
		let article: ArticleRow | null = null
		try {
			article = await fetchArticleById(id)
		} catch (fetchError) {
			console.error('ArticlePage - Error fetching article:', fetchError)
			// fetchArticleById에서 오류가 발생한 경우에도 admin 모드라면 계속 진행
			if (admin !== "true") {
				console.log('ArticlePage - Not admin mode, showing 404 due to fetch error')
				notFound()
			}
		}
		
		console.log('ArticlePage - Article:', article)
		
		if (!article) {
			console.log('ArticlePage - Article not found')
			notFound()
		}
		
		// admin 모드인지 확인
		const isAdmin = admin === "true"
		
		console.log('ArticlePage - IsAdmin:', isAdmin, 'IsPublished:', article.is_published)
		
		// 게시되지 않은 글이고 admin이 아닌 경우 404
		if (!article.is_published && !isAdmin) {
			console.log('ArticlePage - Not published and not admin, showing 404')
			notFound()
		}

		return (
			<div className="py-16">
				<div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
					<div className="mb-8">
						<Button variant="ghost" asChild>
							<Link href={isAdmin ? "/admin" : "/articles"} className="flex items-center gap-2">
								<ArrowLeft className="h-4 w-4" />
								{isAdmin ? "관리자 페이지로 돌아가기" : "모든 글로 돌아가기"}
							</Link>
						</Button>
					</div>

					{/* Admin 전용 상태 표시 */}
					{isAdmin && !article.is_published && (
						<div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
							<div className="flex items-center justify-between">
								<div className="flex items-center gap-2">
									<Eye className="h-4 w-4 text-yellow-600" />
									<span className="text-yellow-800 font-medium">초안 상태</span>
									<span className="text-yellow-600 text-sm">이 글은 아직 게시되지 않았습니다.</span>
								</div>
								<Button asChild size="sm" variant="outline">
									<Link href={`/admin/edit/${article.id}`} className="flex items-center gap-2">
										<Edit className="h-4 w-4" />
										수정하기
									</Link>
								</Button>
							</div>
						</div>
					)}

					<div className="mb-8">
						<div className="flex items-center gap-2 mb-4">
							<Badge variant="secondary">{article.category ?? "기타"}</Badge>
							{!article.is_published && isAdmin && (
								<Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-200">
									초안
								</Badge>
							)}
							<div className="flex items-center gap-4 text-sm text-muted-foreground">
								<div className="flex items-center gap-1">
									<Calendar className="h-4 w-4" />
									{new Date(article.created_at).toISOString().slice(0,10)}
								</div>
							</div>
						</div>

						<h1 className="text-4xl font-bold text-foreground mb-4">{article.title}</h1>
						{article.description && (
							<p className="text-xl text-muted-foreground mb-6">{article.description}</p>
						)}
					</div>

					<Card>
						<CardContent className="p-8">
							<div className="prose prose-gray max-w-none">
								<div className="whitespace-pre-wrap text-foreground leading-relaxed">{article.content}</div>
							</div>
						</CardContent>
					</Card>

					{/* Google AdSense 광고 - 아티클 하단 */}
					<AdSenseArticleBottom />
				</div>
			</div>
		)
	} catch (error) {
		console.error('ArticlePage - Unexpected error:', error)
		notFound()
	}
}

export async function generateStaticParams() { return [] }
