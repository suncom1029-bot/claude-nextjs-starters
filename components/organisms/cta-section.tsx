import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="border-t bg-muted/50">
      <div className="container py-20">
        <div className="mx-auto max-w-3xl space-y-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            지금 바로 시작하세요
          </h2>
          <p className="text-lg text-muted-foreground">
            검증된 컴포넌트와 최신 기술 스택으로
            프로젝트를 빠르게 시작할 수 있습니다.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" asChild>
              <Link href="/register">
                무료로 시작하기
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/dashboard">대시보드 보기</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
