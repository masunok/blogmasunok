import ArticlePageClient from "./ArticlePageClient"

// Mock data for articles (same as in articles page)
const allArticles = [
  {
    id: 1,
    title: "React 18의 새로운 기능들",
    description: "React 18에서 추가된 Concurrent Features와 Suspense의 활용법을 알아봅시다.",
    content: "...",
    date: "2025-01-10",
    readTime: "5분",
    category: "React",
    tags: ["React", "JavaScript", "Frontend"],
  },
  {
    id: 2,
    title: "Next.js App Router 완벽 가이드",
    description: "Next.js 13+의 App Router를 활용한 모던 웹 개발 방법론을 소개합니다.",
    content: "...",
    date: "2025-01-08",
    readTime: "8분",
    category: "Next.js",
    tags: ["Next.js", "React", "SSR"],
  },
  // Add more articles as needed...
]

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function ArticlePage({ params }: PageProps) {
  const { id } = await params

  return <ArticlePageClient id={id} />
}

export async function generateStaticParams() {
  return allArticles.map((article) => ({
    id: article.id.toString(),
  }))
}
