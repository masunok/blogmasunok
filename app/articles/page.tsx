"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Calendar, Clock } from "lucide-react"

// Mock data for articles
const allArticles = [
  {
    id: 1,
    title: "React 18의 새로운 기능들",
    description: "React 18에서 추가된 Concurrent Features와 Suspense의 활용법을 알아봅시다.",
    content: "React 18은 많은 새로운 기능들을 도입했습니다...",
    date: "2025-01-10",
    readTime: "5분",
    category: "React",
    tags: ["React", "JavaScript", "Frontend"],
  },
  {
    id: 2,
    title: "Next.js App Router 완벽 가이드",
    description: "Next.js 13+의 App Router를 활용한 모던 웹 개발 방법론을 소개합니다.",
    content: "Next.js App Router는 새로운 패러다임을 제시합니다...",
    date: "2025-01-08",
    readTime: "8분",
    category: "Next.js",
    tags: ["Next.js", "React", "SSR"],
  },
  {
    id: 3,
    title: "TypeScript 고급 타입 시스템",
    description: "TypeScript의 고급 타입 기능들을 활용해 더 안전한 코드를 작성하는 방법입니다.",
    content: "TypeScript의 고급 타입 시스템을 마스터하면...",
    date: "2025-01-05",
    readTime: "12분",
    category: "TypeScript",
    tags: ["TypeScript", "JavaScript", "Types"],
  },
  {
    id: 4,
    title: "효과적인 코드 리뷰 방법",
    description: "팀 개발에서 코드 품질을 높이는 리뷰 문화 만들기에 대해 이야기합니다.",
    content: "좋은 코드 리뷰는 팀의 성장을 이끕니다...",
    date: "2025-01-03",
    readTime: "6분",
    category: "개발 문화",
    tags: ["코드리뷰", "팀워크", "개발문화"],
  },
  {
    id: 5,
    title: "웹 성능 최적화 실전 가이드",
    description: "실제 프로젝트에서 적용할 수 있는 웹 성능 최적화 기법들을 정리했습니다.",
    content: "웹 성능 최적화는 사용자 경험의 핵심입니다...",
    date: "2025-01-01",
    readTime: "10분",
    category: "성능 최적화",
    tags: ["성능", "최적화", "웹개발"],
  },
  {
    id: 6,
    title: "Node.js 백엔드 아키텍처 설계",
    description: "확장 가능한 Node.js 백엔드 애플리케이션 아키텍처 설계 방법을 다룹니다.",
    content: "좋은 백엔드 아키텍처는 프로젝트의 성공을 좌우합니다...",
    date: "2024-12-28",
    readTime: "15분",
    category: "Backend",
    tags: ["Node.js", "Backend", "Architecture"],
  },
  {
    id: 7,
    title: "CSS Grid vs Flexbox 완벽 비교",
    description: "CSS Grid와 Flexbox의 차이점과 각각의 적절한 사용 시나리오를 알아봅시다.",
    content: "CSS 레이아웃의 두 강자를 비교해보겠습니다...",
    date: "2024-12-25",
    readTime: "7분",
    category: "CSS",
    tags: ["CSS", "Layout", "Grid", "Flexbox"],
  },
  {
    id: 8,
    title: "개발자를 위한 Git 워크플로우",
    description: "효율적인 Git 브랜치 전략과 협업 워크플로우를 소개합니다.",
    content: "Git을 제대로 활용하면 협업이 훨씬 수월해집니다...",
    date: "2024-12-22",
    readTime: "9분",
    category: "Git",
    tags: ["Git", "협업", "버전관리"],
  },
]

const categories = ["전체", ...Array.from(new Set(allArticles.map((article) => article.category)))]

export default function ArticlesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("전체")

  const filteredArticles = allArticles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesCategory = selectedCategory === "전체" || article.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">모든 글</h1>
          <p className="text-lg text-muted-foreground">개발과 교육에 관한 다양한 이야기들을 만나보세요</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="글 제목, 내용, 태그로 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-shadow h-full flex flex-col">
              <CardHeader className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {article.category}
                  </Badge>
                  <div className="flex items-center text-xs text-muted-foreground gap-2">
                    <Calendar className="h-3 w-3" />
                    {article.date}
                  </div>
                </div>
                <CardTitle className="text-xl line-clamp-2">{article.title}</CardTitle>
                <CardDescription className="line-clamp-3">{article.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    {article.readTime} 읽기
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {article.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button asChild size="sm" className="w-full">
                  <Link href={`/articles/${article.id}`}>읽어보기</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">검색 결과가 없습니다.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("전체")
              }}
              className="mt-4"
            >
              필터 초기화
            </Button>
          </div>
        )}

        {/* Results Count */}
        {filteredArticles.length > 0 && (
          <div className="text-center mt-8">
            <p className="text-muted-foreground">총 {filteredArticles.length}개의 글이 있습니다</p>
          </div>
        )}
      </div>
    </div>
  )
}
