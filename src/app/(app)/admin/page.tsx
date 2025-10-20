import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Settings } from 'lucide-react';

export default function AdminPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold font-headline">Admin Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>System Configuration</CardTitle>
          <CardDescription>
            Manage roles, templates, and integrations. This section is under
            construction.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center text-muted-foreground min-h-[400px]">
          <Settings className="h-16 w-16 mb-4 animate-spin-slow" />
          <h3 className="text-xl font-semibold">Coming Soon</h3>
          <p>
            Advanced administrative controls will be available here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
