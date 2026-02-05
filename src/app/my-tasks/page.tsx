import AppLayout from '@/components/layout/AppLayout';
import TaskList from '@/components/tasks/TaskList';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { tasks, users } from '@/lib/data';
import type { Task, User } from '@/lib/types';
import { TaskStatus } from '@/lib/types';

export default function MyTasksPage() {
  const currentUserId = 'user_2'; // Mock current user

  const postedTasks = tasks
    .filter((task) => task.postedBy === currentUserId)
    .map(task => ({ ...task, poster: users.find(u => u.id === task.postedBy) }));
  
  const acceptedTasks = tasks
    .filter((task) => task.acceptedBy === currentUserId)
    .map(task => ({ ...task, poster: users.find(u => u.id === task.postedBy) }));

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold font-headline mb-6">My Gigs</h1>
        <Tabs defaultValue="accepted" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="accepted">Accepted ({acceptedTasks.length})</TabsTrigger>
            <TabsTrigger value="posted">Posted ({postedTasks.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="accepted" className="mt-6">
             <TaskList tasks={acceptedTasks as (Task & { poster: User })[]} />
          </TabsContent>
          <TabsContent value="posted" className="mt-6">
            <TaskList tasks={postedTasks as (Task & { poster: User })[]} />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
