import { StatsCard } from '@/components/organisms/stats-card'
import { Users, DollarSign, Activity, TrendingUp } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground">
          프로젝트 현황을 한눈에 확인하세요
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="전체 사용자"
          value="2,345"
          description="지난 달 대비"
          icon={Users}
          trend={{ value: '12.5%', isPositive: true }}
        />
        <StatsCard
          title="수익"
          value="₩1,234,567"
          description="이번 달 수익"
          icon={DollarSign}
          trend={{ value: '8.2%', isPositive: true }}
        />
        <StatsCard
          title="활성 사용자"
          value="1,234"
          description="현재 접속 중"
          icon={Activity}
          trend={{ value: '3.1%', isPositive: false }}
        />
        <StatsCard
          title="성장률"
          value="+573"
          description="이번 주 신규 가입"
          icon={TrendingUp}
          trend={{ value: '15.3%', isPositive: true }}
        />
      </div>

      <div className="rounded-lg border bg-card p-8 text-card-foreground">
        <h2 className="mb-4 text-xl font-semibold">최근 활동</h2>
        <p className="text-muted-foreground">
          여기에 차트나 최근 활동 목록을 추가할 수 있습니다.
        </p>
      </div>
    </div>
  )
}
