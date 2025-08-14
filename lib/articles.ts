import { supabase } from '@/lib/supabase'

// 캐싱 헤더를 포함한 Supabase 요청 헬퍼 함수
async function supabaseWithCache<T>(
	query: Promise<{ data: T | null; error: any }>,
	options: { cache?: 'no-cache' | 'force-cache' | 'default' } = {}
): Promise<{ data: T | null; error: any }> {
	const { cache = 'no-cache' } = options
	
	// 캐싱 옵션에 따른 헤더 설정
	if (cache === 'no-cache') {
		// 이미 Supabase 클라이언트에서 전역으로 설정됨
	}
	
	return query
}

export interface ArticleRow {
	id: string
	title: string
	content: string
	description: string | null
	category: string | null
	author_id: string | null
	created_at: string
	updated_at: string
	is_published: boolean
	published: boolean // is_published와 동일한 타입으로 추가
	views: number | null
}

export async function fetchRecentPublishedArticles(limit: number = 5): Promise<ArticleRow[]> {
	const { data, error } = await supabase
		.from('articles')
		.select('*')
		.eq('published', true) // published 칼럼 사용
		.order('created_at', { ascending: false })
		.limit(limit)

	if (error) throw error
	return data as ArticleRow[]
}

export async function fetchAllPublishedArticles(): Promise<ArticleRow[]> {
	try {
		console.log('fetchAllPublishedArticles - Fetching all published articles...')
		
		const { data, error } = await supabase
			.from('articles')
			.select('*')
			.eq('published', true) // published 칼럼 사용
			.order('created_at', { ascending: false })

		if (error) {
			console.error('fetchAllPublishedArticles - Supabase error:', error)
			throw error
		}
		
		console.log('fetchAllPublishedArticles - Raw data from Supabase:', data)
		console.log('fetchAllPublishedArticles - Articles found:', data?.length || 0)
		
		if (data && data.length > 0) {
			console.log('fetchAllPublishedArticles - Sample article:', data[0])
			console.log('fetchAllPublishedArticles - All articles published status:', data.map(a => ({ id: a.id, title: a.title, published: a.published })))
		} else {
			console.log('fetchAllPublishedArticles - No articles found with published = true')
		}
		
		return data as ArticleRow[] || []
	} catch (error) {
		console.error('fetchAllPublishedArticles - Unexpected error:', error)
		throw error
	}
}

export async function fetchArticleById(id: string): Promise<ArticleRow | null> {
	try {
		console.log('fetchArticleById - Fetching article with ID:', id)
		
		const { data, error } = await supabase
			.from('articles')
			.select('*')
			.eq('id', id)
			.single()

		if (error) {
			console.error('fetchArticleById - Supabase error:', error)
			if ((error as any).code === 'PGRST116') {
				console.log('fetchArticleById - Article not found (PGRST116)')
				return null
			}
			throw error
		}
		
		console.log('fetchArticleById - Article found:', data)
		return data as ArticleRow
	} catch (error) {
		console.error('fetchArticleById - Unexpected error:', error)
		throw error
	}
}

export interface CreateArticleInput {
	title: string
	content: string
	description?: string
	category?: string
	isPublished?: boolean
	authorId: string
}

export async function createArticle(input: CreateArticleInput) {
	const { title, content, description, category, isPublished = false, authorId } = input
	const { data, error } = await supabase
		.from('articles')
		.insert({
			title,
			content,
			description: description ?? null,
			category: category ?? null,
			is_published: isPublished,
			published: isPublished, // is_published와 동일한 값으로 설정
			author_id: authorId,
		})
		.select('*')
		.single()

	if (error) throw error
	return data as ArticleRow
}

export interface UpdateArticleInput {
	id: string
	title?: string
	content?: string
	description?: string
	category?: string
	isPublished?: boolean
}

export async function updateArticle(input: UpdateArticleInput) {
	const { id, title, content, description, category, isPublished } = input
	
	const updateData: any = {}
	if (title !== undefined) updateData.title = title
	if (content !== undefined) updateData.content = content
	if (description !== undefined) updateData.description = description
	if (category !== undefined) updateData.category = category
	if (isPublished !== undefined) {
		updateData.is_published = isPublished
		updateData.published = isPublished // is_published와 동일한 값으로 설정
	}
	updateData.updated_at = new Date().toISOString()

	const { data, error } = await supabase
		.from('articles')
		.update(updateData)
		.eq('id', id)
		.select('*')
		.single()

	if (error) throw error
	return data as ArticleRow
} 