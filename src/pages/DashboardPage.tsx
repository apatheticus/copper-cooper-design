/**
 * DashboardPage - Real-world component composition demo
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle V: Component Reusability
 *
 * Demonstrates how components work together in a production dashboard.
 *
 * @example
 * <Route path="/dashboard" element={<DashboardPage />} />
 */

import {
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  Bell,
  Search,
  TrendingUp,
  TrendingDown,
  Activity,
  Calendar,
  ChevronRight,
  Plus,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { FadeIn, ScrollReveal, StaggerChildren, StaggerItem } from '@/components/animations'
import { BarChart, LineChart, DonutChart, GaugeChart, AreaChart } from '@/components/charts'
import {
  Container,
  Navbar,
  NavbarBrand,
  NavbarActions,
  Sidebar,
  SidebarSection,
  SidebarItem,
  PageBackground,
} from '@/components/layout'
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardHeader,
  CardBody,
  Progress,
  Skeleton,
  StatCard,
  ThemeToggle,
  Tooltip,
} from '@/components/ui'
import { cn } from '@/lib/utils'

import type { JSX } from 'react'

// Sample data
const revenueData = [
  { label: 'Jan', value: 4200 },
  { label: 'Feb', value: 5100 },
  { label: 'Mar', value: 4800 },
  { label: 'Apr', value: 6200 },
  { label: 'May', value: 5800 },
  { label: 'Jun', value: 7100 },
]

const userGrowthData = [
  { label: 'W1', value: 1200 },
  { label: 'W2', value: 1450 },
  { label: 'W3', value: 1320 },
  { label: 'W4', value: 1780 },
  { label: 'W5', value: 1650 },
  { label: 'W6', value: 1980 },
  { label: 'W7', value: 2100 },
  { label: 'W8', value: 2450 },
]

const pageViewsData = [
  { label: 'Mon', value: 2100 },
  { label: 'Tue', value: 2450 },
  { label: 'Wed', value: 2200 },
  { label: 'Thu', value: 2800 },
  { label: 'Fri', value: 2650 },
  { label: 'Sat', value: 1900 },
  { label: 'Sun', value: 1750 },
]

const trafficSourcesData = [
  { label: 'Direct', value: 35 },
  { label: 'Organic', value: 28 },
  { label: 'Referral', value: 18 },
  { label: 'Social', value: 12 },
  { label: 'Email', value: 7 },
]

const recentActivity = [
  { id: 1, user: 'Alice Chen', action: 'created a new project', time: '2 min ago', avatar: 'AC' },
  {
    id: 2,
    user: 'Bob Martinez',
    action: 'updated dashboard settings',
    time: '15 min ago',
    avatar: 'BM',
  },
  {
    id: 3,
    user: 'Carol White',
    action: 'exported analytics report',
    time: '1 hour ago',
    avatar: 'CW',
  },
  { id: 4, user: 'David Kim', action: 'invited 3 team members', time: '2 hours ago', avatar: 'DK' },
]

const upcomingTasks = [
  { id: 1, title: 'Review Q2 metrics', priority: 'high', due: 'Today' },
  { id: 2, title: 'Team standup meeting', priority: 'medium', due: 'Tomorrow' },
  { id: 3, title: 'Update documentation', priority: 'low', due: 'This week' },
]

/**
 * DashboardPage - Demonstrates real-world component composition
 */
export function DashboardPage(): JSX.Element {
  const [isLoading] = useState(false)

  return (
    <>
      {/* T014: PageBackground for themed static gradient */}
      <PageBackground />

      <div
        className={cn('relative z-10 min-h-screen text-fg')}
      >
        {/* Top Navbar */}
        <Navbar className="fixed left-0 right-0 top-0 z-40">
          <NavbarBrand>
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-copper font-display text-sm font-bold text-white">
                CC
              </span>
              <span className="font-display font-bold">Dashboard</span>
            </Link>
          </NavbarBrand>
          <NavbarActions>
            <div className="flex items-center gap-4">
              <Tooltip content="Search" position="bottom">
                <button
                  type="button"
                  aria-label="Search"
                  className="rounded-lg p-2 text-fg-muted transition-colors hover:bg-overlay/10 hover:text-fg"
                >
                  <Search className="h-5 w-5" />
                </button>
              </Tooltip>
              <Tooltip content="Notifications" position="bottom">
                <button
                  type="button"
                  aria-label="Notifications"
                  className="relative rounded-lg p-2 text-fg-muted transition-colors hover:bg-overlay/10 hover:text-fg"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-error" />
                </button>
              </Tooltip>
              <ThemeToggle />
              <Avatar status="online" size="sm">
                JD
              </Avatar>
            </div>
          </NavbarActions>
        </Navbar>

        {/* Sidebar */}
        <Sidebar collapsible defaultCollapsed={false} className="fixed bottom-0 left-0 top-16 z-30">
          <SidebarSection title="Main">
            <SidebarItem href="/dashboard" icon={LayoutDashboard} active>
              Dashboard
            </SidebarItem>
            <SidebarItem href="/dashboard/users" icon={Users}>
              Users
            </SidebarItem>
            <SidebarItem href="/dashboard/analytics" icon={BarChart3}>
              Analytics
            </SidebarItem>
          </SidebarSection>
          <SidebarSection title="Settings">
            <SidebarItem href="/dashboard/settings" icon={Settings}>
              Settings
            </SidebarItem>
          </SidebarSection>
        </Sidebar>

        {/* Main Content - margin matches expanded sidebar width */}
        <main className="ml-64 pb-8 pt-20">
          <Container>
            {/* Page Header */}
            <FadeIn>
              <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="mb-1 font-display text-2xl font-bold">Welcome back, John</h1>
                  <p className="text-fg-muted">
                    Here&apos;s what&apos;s happening with your projects today.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm">
                    <Calendar className="mr-2 h-4 w-4" />
                    Last 30 days
                  </Button>
                  <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    New Project
                  </Button>
                </div>
              </div>
            </FadeIn>

            {/* Stats Grid */}
            <ScrollReveal>
              <StaggerChildren className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {isLoading ? (
                  <>
                    {[1, 2, 3, 4].map((i) => (
                      <StaggerItem key={i}>
                        <Card>
                          <CardBody>
                            <Skeleton variant="text" width="40%" className="mb-2" />
                            <Skeleton variant="text" width="60%" height={32} className="mb-4" />
                            <Skeleton variant="text" width="30%" />
                          </CardBody>
                        </Card>
                      </StaggerItem>
                    ))}
                  </>
                ) : (
                  <>
                    <StaggerItem>
                      <StatCard
                        title="Total Revenue"
                        value="$127,450"
                        trend={{ value: 12.5, direction: 'up' }}
                        sparklineData={[40, 55, 45, 60, 50, 70, 65]}
                        icon={<TrendingUp className="h-5 w-5 text-success" />}
                      />
                    </StaggerItem>
                    <StaggerItem>
                      <StatCard
                        title="Active Users"
                        value="24,589"
                        trend={{ value: 8.2, direction: 'up' }}
                        sparklineData={[30, 45, 35, 50, 40, 60, 55]}
                        icon={<Users className="h-5 w-5 text-info" />}
                      />
                    </StaggerItem>
                    <StaggerItem>
                      <StatCard
                        title="Conversion Rate"
                        value="3.24%"
                        trend={{ value: 2.1, direction: 'down' }}
                        sparklineData={[50, 45, 55, 40, 45, 35, 38]}
                        icon={<TrendingDown className="h-5 w-5 text-warning" />}
                      />
                    </StaggerItem>
                    <StaggerItem>
                      <StatCard
                        title="Avg. Session"
                        value="4m 32s"
                        trend={{ value: 5.3, direction: 'up' }}
                        sparklineData={[25, 35, 30, 45, 40, 50, 48]}
                        icon={<Activity className="h-5 w-5 text-brand-copper" />}
                      />
                    </StaggerItem>
                  </>
                )}
              </StaggerChildren>
            </ScrollReveal>

            {/* Charts Row */}
            <ScrollReveal>
              <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Revenue Chart */}
                <FadeIn>
                  <Card>
                    <CardHeader
                      title="Revenue Overview"
                      action={
                        <Badge variant="soft" color="success">
                          +12.5%
                        </Badge>
                      }
                    />
                    <CardBody>
                      <BarChart data={revenueData} height={220} showValues />
                    </CardBody>
                  </Card>
                </FadeIn>

                {/* User Growth Chart */}
                <FadeIn delay={0.1}>
                  <Card>
                    <CardHeader
                      title="User Growth"
                      action={
                        <Badge variant="soft" color="info">
                          Weekly
                        </Badge>
                      }
                    />
                    <CardBody>
                      <LineChart data={userGrowthData} height={220} showArea showDots />
                    </CardBody>
                  </Card>
                </FadeIn>

                {/* Page Views Chart */}
                <FadeIn delay={0.15}>
                  <Card>
                    <CardHeader
                      title="Page Views"
                      action={
                        <Badge variant="soft" color="warning">
                          Daily
                        </Badge>
                      }
                    />
                    <CardBody>
                      <AreaChart data={pageViewsData} xKey="label" yKey="value" height={220} />
                    </CardBody>
                  </Card>
                </FadeIn>
              </div>
            </ScrollReveal>

            {/* Bottom Row */}
            <ScrollReveal>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Traffic Sources */}
                <FadeIn>
                  <Card className="lg:col-span-1">
                    <CardHeader title="Traffic Sources" />
                    <CardBody>
                      <div className="mb-4 flex justify-center">
                        <DonutChart data={trafficSourcesData} size={180} showLabels>
                          <div className="text-center">
                            <span className="block text-xl font-bold">100%</span>
                            <span className="text-xs text-fg-muted">Total</span>
                          </div>
                        </DonutChart>
                      </div>
                    </CardBody>
                  </Card>
                </FadeIn>

                {/* Recent Activity */}
                <FadeIn delay={0.1}>
                  <Card className="lg:col-span-1">
                    <CardHeader
                      title="Recent Activity"
                      action={
                        <button
                          type="button"
                          className="flex items-center gap-1 text-sm text-brand-copper-light hover:text-brand-copper"
                        >
                          View all <ChevronRight className="h-4 w-4" />
                        </button>
                      }
                    />
                    <CardBody className="p-0">
                      <div className="divide-y divide-border/10">
                        {recentActivity.map((item) => (
                          <div key={item.id} className="flex items-center gap-3 px-6 py-3">
                            <Avatar size="sm">{item.avatar}</Avatar>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm">
                                <span className="font-medium">{item.user}</span>{' '}
                                <span className="text-fg-muted">{item.action}</span>
                              </p>
                              <p className="text-xs text-fg-subtle">{item.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardBody>
                  </Card>
                </FadeIn>

                {/* Tasks & System Health */}
                <FadeIn delay={0.2}>
                  <div className="space-y-6">
                    {/* Upcoming Tasks */}
                    <Card>
                      <CardHeader title="Upcoming Tasks" />
                      <CardBody className="p-0">
                        <div className="divide-y divide-border/10">
                          {upcomingTasks.map((task) => (
                            <div
                              key={task.id}
                              className="flex items-center justify-between px-6 py-3"
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className={cn(
                                    'h-2 w-2 rounded-full',
                                    task.priority === 'high' && 'bg-error',
                                    task.priority === 'medium' && 'bg-warning',
                                    task.priority === 'low' && 'bg-success'
                                  )}
                                />
                                <span className="text-sm">{task.title}</span>
                              </div>
                              <span className="text-xs text-fg-subtle">{task.due}</span>
                            </div>
                          ))}
                        </div>
                      </CardBody>
                    </Card>

                    {/* System Health */}
                    <Card>
                      <CardHeader title="System Health" />
                      <CardBody>
                        <div className="mb-4 flex justify-center">
                          <GaugeChart value={92} max={100} size={140} label="Uptime" />
                        </div>
                        <div className="space-y-3">
                          <div>
                            <div className="mb-1 flex justify-between text-sm">
                              <span className="text-fg-muted">CPU Usage</span>
                              <span>45%</span>
                            </div>
                            <Progress value={45} size="sm" />
                          </div>
                          <div>
                            <div className="mb-1 flex justify-between text-sm">
                              <span className="text-fg-muted">Memory</span>
                              <span>72%</span>
                            </div>
                            <Progress value={72} size="sm" />
                          </div>
                        </div>
                      </CardBody>
                    </Card>
                  </div>
                </FadeIn>
              </div>
            </ScrollReveal>
          </Container>
        </main>
      </div>
    </>
  )
}

export default DashboardPage
