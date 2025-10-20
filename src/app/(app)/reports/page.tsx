import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { BarChart } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold font-headline">Reports</h1>
      <Card>
        <CardHeader>
          <CardTitle>Reporting Dashboard</CardTitle>
          <CardDescription>
            Analytics and insights on training effectiveness. This section is
            under construction.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center text-muted-foreground min-h-[400px]">
          <BarChart className="h-16 w-16 mb-4" />
          <h3 className="text-xl font-semibold">Coming Soon</h3>
          <p>Detailed reports and visualizations will be available here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
