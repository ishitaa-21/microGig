import type { Task } from '@/lib/types';
import TaskCard from './TaskCard';

type TaskListProps = {
  tasks: (Task & { poster: any })[];
};

export default function TaskList({ tasks }: TaskListProps) {
  return (
    <div className="space-y-4">
      {tasks.length > 0 ? (
        tasks.map((task) => <TaskCard key={task.id} task={task} />)
      ) : (
        <div className="text-center py-12">
            <h3 className="text-xl font-semibold">No Gigs Found</h3>
            <p className="text-muted-foreground">There are no available gigs in your area right now.</p>
        </div>
      )}
    </div>
  );
}
