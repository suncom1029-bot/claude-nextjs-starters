import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Layers, Zap, Shield, Palette } from 'lucide-react'

const features = [
  {
    title: 'Atomic Design',
    description:
      '재사용 가능한 컴포넌트 계층 구조로 확장 가능하고 유지보수하기 쉬운 코드베이스를 구축하세요.',
    icon: Layers,
  },
  {
    title: '빠른 개발',
    description:
      'Next.js 16과 최신 개발 도구로 생산성을 극대화하고 빠르게 프로젝트를 진행하세요.',
    icon: Zap,
  },
  {
    title: '타입 안전성',
    description:
      'TypeScript와 Zod를 활용한 완전한 타입 안전성으로 런타임 오류를 사전에 방지하세요.',
    icon: Shield,
  },
  {
    title: '다크모드',
    description:
      'next-themes를 활용한 매끄러운 다크모드 전환으로 사용자 경험을 향상시키세요.',
    icon: Palette,
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="container py-20">
      <div className="mx-auto max-w-5xl space-y-12">
        <div className="space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            강력한 기능
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            현대적인 웹 개발에 필요한 모든 것이 준비되어 있습니다.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card key={feature.title}>
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
