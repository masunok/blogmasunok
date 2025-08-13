import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Mock data for recent articles
const recentArticles = [
  {
    id: 1,
    title: "React 18의 새로운 기능들",
    description: "React 18에서 추가된 Concurrent Features와 Suspense의 활용법을 알아봅시다.",
    date: "2025-01-10",
    readTime: "5분",
  },
  {
    id: 2,
    title: "Next.js App Router 완벽 가이드",
    description: "Next.js 13+의 App Router를 활용한 모던 웹 개발 방법론을 소개합니다.",
    date: "2025-01-08",
    readTime: "8분",
  },
  {
    id: 3,
    title: "TypeScript 고급 타입 시스템",
    description: "TypeScript의 고급 타입 기능들을 활용해 더 안전한 코드를 작성하는 방법입니다.",
    date: "2025-01-05",
    readTime: "12분",
  },
  {
    id: 4,
    title: "효과적인 코드 리뷰 방법",
    description: "팀 개발에서 코드 품질을 높이는 리뷰 문화 만들기에 대해 이야기합니다.",
    date: "2025-01-03",
    readTime: "6분",
  },
  {
    id: 5,
    title: "웹 성능 최적화 실전 가이드",
    description: "실제 프로젝트에서 적용할 수 있는 웹 성능 최적화 기법들을 정리했습니다.",
    date: "2025-01-01",
    readTime: "10분",
  },
]

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">개발 강사 마선옥의 블로그</h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
              개발과 교육에 대한 경험과 지식을 나누는 공간입니다. 실무에서 얻은 인사이트와 최신 기술 트렌드를 함께
              탐구해보세요.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button asChild size="lg">
                <Link href="/articles">최신 글 보기</Link>
              </Button>
              <Button variant="outline" asChild size="lg">
                <Link href="/about">소개 보기</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Articles Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">최근 글</h2>
            <p className="mt-4 text-lg text-muted-foreground">최근에 작성한 개발 관련 글들을 확인해보세요</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recentArticles.map((article) => (
              <Card key={article.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{article.title}</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    {article.date} · {article.readTime} 읽기
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{article.description}</p>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/articles/${article.id}`}>읽어보기</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link href="/articles">모든 글 보기</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
