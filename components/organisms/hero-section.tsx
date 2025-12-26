import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="container flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-8 py-20 text-center">
      <div className="max-w-3xl space-y-6">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Atomic Design 기반
          <br />
          <span className="text-primary">모던 웹 스타터킷</span>
        </h1>

        <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
          Next.js 16, TypeScript, Tailwind CSS, ShadcnUI를 활용한
          검증된 컴포넌트 시스템으로 빠르게 프로젝트를 시작하세요.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" asChild>
            <Link href="/dashboard">
              시작하기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#features">더 알아보기</Link>
          </Button>
        </div>
      </div>

      <div className="grid w-full max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: '컴포넌트', value: '50+' },
          { label: '반응형', value: '100%' },
          { label: '다크모드', value: '지원' },
          { label: 'TypeScript', value: '완전' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col gap-1 rounded-lg border bg-card p-6 text-card-foreground"
          >
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
