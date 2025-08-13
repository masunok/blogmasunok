import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Mail, Github, Linkedin } from "lucide-react"

export default function AboutPage() {
  const skills = [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "Java",
    "Spring Boot",
    "MySQL",
    "MongoDB",
    "AWS",
    "Docker",
    "Git",
    "교육 설계",
    "멘토링",
  ]

  const experiences = [
    {
      title: "시니어 개발 강사",
      company: "테크 교육원",
      period: "2020 - 현재",
      description: "풀스택 웹 개발 과정 설계 및 강의, 200명 이상의 개발자 양성",
    },
    {
      title: "프론트엔드 개발자",
      company: "스타트업 A",
      period: "2018 - 2020",
      description: "React 기반 웹 애플리케이션 개발 및 팀 리딩",
    },
    {
      title: "풀스택 개발자",
      company: "IT 솔루션 B",
      period: "2015 - 2018",
      description: "Java Spring 백엔드 및 React 프론트엔드 개발",
    },
  ]

  return (
    <div className="py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="w-32 h-32 bg-muted rounded-full mx-auto mb-8 flex items-center justify-center">
            <span className="text-4xl font-bold text-muted-foreground">마선옥</span>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">개발 강사 마선옥</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            실무 경험을 바탕으로 한 실용적인 개발 교육을 통해 더 나은 개발자로 성장할 수 있도록 돕고 있습니다.
          </p>
        </div>

        {/* About Section */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">소개</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              안녕하세요! 8년차 개발자이자 5년차 개발 강사 마선옥입니다. 다양한 프로젝트 경험을 통해 쌓은 실무 노하우를
              바탕으로 실용적이고 체계적인 개발 교육을 진행하고 있습니다.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              특히 웹 개발 분야에서 프론트엔드부터 백엔드까지 전 영역을 아우르는 풀스택 개발 역량을 갖추고 있으며, 이를
              바탕으로 체계적인 커리큘럼을 설계하여 수강생들이 실무에 바로 적용할 수 있는 기술을 습득할 수 있도록 돕고
              있습니다.
            </p>
          </CardContent>
        </Card>

        {/* Skills Section */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">전문 기술</CardTitle>
            <CardDescription>주요 기술 스택 및 전문 분야</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Experience Section */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">경력</CardTitle>
            <CardDescription>주요 경력 사항</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <div key={index} className="border-l-2 border-muted pl-6 pb-6 last:pb-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="text-lg font-semibold text-foreground">{exp.title}</h3>
                    <span className="text-sm text-muted-foreground">{exp.period}</span>
                  </div>
                  <p className="text-muted-foreground font-medium mb-2">{exp.company}</p>
                  <p className="text-muted-foreground">{exp.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Philosophy Section */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">교육 철학</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold mb-2">실무 중심 교육</h3>
                <p className="text-muted-foreground">
                  이론보다는 실제 프로젝트에서 사용되는 기술과 패턴을 중심으로 실무에 바로 적용 가능한 교육을
                  진행합니다.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">개별 맞춤 지도</h3>
                <p className="text-muted-foreground">
                  각 수강생의 수준과 목표에 맞춰 개별적인 피드백과 맞춤형 학습 방향을 제시합니다.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">지속적인 성장</h3>
                <p className="text-muted-foreground">
                  단순한 기술 전달이 아닌, 스스로 학습하고 성장할 수 있는 능력을 기를 수 있도록 돕습니다.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">협업과 소통</h3>
                <p className="text-muted-foreground">
                  개발 실력뿐만 아니라 팀워크와 소통 능력도 함께 기를 수 있는 환경을 만들어갑니다.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">연락처</CardTitle>
            <CardDescription>궁금한 점이 있으시면 언제든 연락해주세요</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <Mail className="h-4 w-4" />
                sunok.ma@example.com
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <Github className="h-4 w-4" />
                GitHub
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
