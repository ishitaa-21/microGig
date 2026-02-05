import AppLayout from '@/components/layout/AppLayout';
import TaskList from '@/components/tasks/TaskList';
import { tasks, users } from '@/lib/data';
import type { Task } from '@/lib/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function Home() {
  const populatedTasks = tasks.map(task => {
    const poster = users.find(u => u.id === task.postedBy);
    return { ...task, poster };
  });

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold font-headline text-foreground">
            Nearby Gigs
          </h1>
          <Button asChild className="hidden md:flex">
            <Link href="/post-task">
              <PlusCircle className="mr-2 h-4 w-4" /> Post a Gig
            </Link>
          </Button>
        </div>
        <TaskList tasks={populatedTasks as (Task & { poster: any })[]} />
      </div>
    </AppLayout>
  );
}
