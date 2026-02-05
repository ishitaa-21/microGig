import AppLayout from '@/components/layout/AppLayout';
import PostTaskForm from '@/components/tasks/PostTaskForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function PostTaskPage() {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-6">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl md:text-3xl font-headline">Post a New Gig</CardTitle>
            <CardDescription>
              Describe the task you need help with, and our AI will help you set a fair price.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PostTaskForm />
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
