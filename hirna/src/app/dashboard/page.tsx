import { Card, CardContent, CardHeader } from '@/components/ui/Card';

export default function DashboardHome() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-indigo-900">Welcome back</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>Applications</CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">3</div>
            <div className="text-sm text-slate-600">active this week</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>Sessions</CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">1</div>
            <div className="text-sm text-slate-600">upcoming</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>Profile</CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">80%</div>
            <div className="text-sm text-slate-600">complete</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

