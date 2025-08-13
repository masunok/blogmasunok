"use client"

import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react"

// Mock data for articles (same as in articles page)
const allArticles = [
  {
    id: 1,
    title: "React 18의 새로운 기능들",
    description: "React 18에서 추가된 Concurrent Features와 Suspense의 활용법을 알아봅시다.",
    content: `
# React 18의 새로운 기능들

React 18은 많은 새로운 기능들을 도입했습니다. 이번 글에서는 가장 중요한 변화들을 살펴보겠습니다.

## Concurrent Features

React 18의 가장 큰 변화는 Concurrent Features의 도입입니다. 이를 통해 React는 더욱 효율적으로 UI 업데이트를 처리할 수 있게 되었습니다.

### useTransition Hook

\`useTransition\` 훅을 사용하면 상태 업데이트의 우선순위를 조절할 수 있습니다:

\`\`\`javascript
import { useTransition, useState } from 'react';

function App() {
  const [isPending, startTransition] = useTransition();
  const [count, setCount] = useState(0);
  
  const handleClick = () => {
    startTransition(() => {
      setCount(count + 1);
    });
  };
  
  return (
    <div>
      <button onClick={handleClick}>
        {isPending ? 'Loading...' : \`Count: \${count}\`}
      </button>
    </div>
  );
}
\`\`\`

## Suspense 개선사항

React 18에서는 Suspense가 더욱 강력해졌습니다. 이제 서버 사이드 렌더링에서도 Suspense를 활용할 수 있습니다.

## 결론

React 18의 새로운 기능들을 활용하면 더욱 효율적이고 사용자 친화적인 애플리케이션을 만들 수 있습니다. 점진적으로 도입해보시기 바랍니다.
    `,
    date: "2025-01-10",
    readTime: "5분",
    category: "React",
    tags: ["React", "JavaScript", "Frontend"],
  },
  {
    id: 2,
    title: "Next.js App Router 완벽 가이드",
    description: "Next.js 13+의 App Router를 활용한 모던 웹 개발 방법론을 소개합니다.",
    content: `
# Next.js App Router 완벽 가이드

Next.js 13에서 도입된 App Router는 새로운 패러다임을 제시합니다. 이번 글에서는 App Router의 핵심 개념들을 살펴보겠습니다.

## 파일 기반 라우팅

App Router는 \`app\` 디렉토리를 기반으로 한 새로운 라우팅 시스템을 제공합니다:

- \`page.tsx\`: 페이지 컴포넌트
- \`layout.tsx\`: 레이아웃 컴포넌트
- \`loading.tsx\`: 로딩 UI
- \`error.tsx\`: 에러 UI

## Server Components

기본적으로 모든 컴포넌트는 Server Component로 렌더링됩니다. 클라이언트 상호작용이 필요한 경우에만 \`'use client'\` 지시어를 사용합니다.

## 데이터 페칭

App Router에서는 컴포넌트 내에서 직접 데이터를 페칭할 수 있습니다:

\`\`\`javascript
async function Page() {
  const data = await fetch('https://api.example.com/data');
  const posts = await data.json();
  
  return (
    <div>
      {posts.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}
\`\`\`

## 결론

App Router는 Next.js의 미래입니다. 새로운 프로젝트에서는 App Router를 적극 활용해보시기 바랍니다.
    `,
    date: "2025-01-08",
    readTime: "8분",
    category: "Next.js",
    tags: ["Next.js", "React", "SSR"],
  },
  // Add more articles as needed...
]

interface ArticlePageClientProps {
  id: string
}

export default function ArticlePageClient({ id }: ArticlePageClientProps) {
  const article = allArticles.find((a) => a.id === Number.parseInt(id))

  if (!article) {
    notFound()
  }

  return (
    <div className="py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-8">
          <Button variant="ghost" asChild>
            <Link href="/articles" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              모든 글로 돌아가기
            </Link>
          </Button>
        </div>

        {/* Article Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary">{article.category}</Badge>
            <div className="flex items-center text-sm text-muted-foreground gap-4">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {article.date}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {article.readTime} 읽기
              </div>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-foreground mb-4">{article.title}</h1>
          <p className="text-xl text-muted-foreground mb-6">{article.description}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              공유하기
            </Button>
          </div>
        </div>

        {/* Article Content */}
        <Card>
          <CardContent className="p-8">
            <div className="prose prose-gray max-w-none">
              <div className="whitespace-pre-wrap text-foreground leading-relaxed">{article.content}</div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="mt-12 flex justify-between">
          <Button variant="outline" asChild>
            <Link href="/articles">← 이전 글</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/articles">다음 글 →</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
