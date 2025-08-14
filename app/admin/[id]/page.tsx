import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Calendar, Eye, Edit } from "lucide-react"
import type { ArticleRow } from "@/lib/articles"

export const revalidate = 0
export const dynamic = "force-dynamic"

interface PageProps { 
	params: Promise<{ id: string }>
	searchParams: Promise<{ 
		title?: string
		content?: string
		description?: string
		category?: string
		is_published?: string
		created_at?: string
		views?: string
	}>
}

export default async function AdminArticlePage({ params, searchParams }: PageProps) {
	try {
		const { id } = await params
		const { title, content, description, category, is_published, created_at, views } = await searchParams
		
		console.log('AdminArticlePage - ID:', id)
		console.log('AdminArticlePage - SearchParams:', { title, content, description, category, is_published, created_at, views })
		
		// 날짜 값을 안전하게 처리
		let safeCreatedAt: string
		try {
			if (created_at && created_at !== 'undefined' && created_at !== 'null') {
				const parsedDate = new Date(created_at)
				if (isNaN(parsedDate.getTime())) {
					throw new Error('Invalid date')
				}
				safeCreatedAt = created_at
			} else {
				safeCreatedAt = new Date().toISOString()
			}
		} catch (dateError) {
			console.warn('AdminArticlePage - Invalid date, using current date:', dateError)
			safeCreatedAt = new Date().toISOString()
		}
		
		// URL 파라미터에서 글 데이터 구성
		const article: ArticleRow = {
			id,
			title: title || '제목 없음',
			content: content || '내용 없음',
			description: description || null,
			category: category || null,
			author_id: null, // admin 페이지에서는 필요하지 않음
			created_at: safeCreatedAt,
			updated_at: safeCreatedAt,
			is_published: is_published === 'true',
			views: views ? parseInt(views) : 0
		}
		
		console.log('AdminArticlePage - Constructed Article:', article)

		return (
			<div className="py-16">
				<div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
					<div className="mb-8">
						<Button variant="ghost" asChild>
							<Link href="/admin" className="flex items-center gap-2">
								<ArrowLeft className="h-4 w-4" />
								관리자 페이지로 돌아가기
							</Link>
						</Button>
					</div>

					{/* 글 상태 표시 */}
					{!article.is_published && (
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
							{!article.is_published && (
								<Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-200">
									초안
								</Badge>
							)}
							{article.is_published && (
								<Badge className="bg-green-100 text-green-800 border-green-200">
									게시됨
								</Badge>
							)}
							<div className="flex items-center gap-4 text-sm text-muted-foreground">
								<div className="flex items-center gap-1">
									<Calendar className="h-4 w-4" />
									{/* 날짜 표시를 안전하게 처리 */}
									{(() => {
										try {
											const date = new Date(article.created_at)
											if (isNaN(date.getTime())) {
												return '날짜 없음'
											}
											return date.toISOString().slice(0, 10)
										} catch {
											return '날짜 없음'
										}
									})()}
								</div>
								<span>조회수 {article.views ?? 0}</span>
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
				</div>
			</div>
		)
	} catch (error) {
		console.error('AdminArticlePage - Unexpected error:', error)
		notFound()
	}
}

export async function generateStaticParams() { return [] }
