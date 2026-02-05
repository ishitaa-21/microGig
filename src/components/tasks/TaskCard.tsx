import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Clock, IndianRupee, MapPin, Star } from 'lucide-react';
import type { Task, User } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type TaskCardProps = {
  task: Task & { poster: User };
};

export default function TaskCard({ task }: TaskCardProps) {
  const posterImage = PlaceHolderImages.find(img => img.id === task.poster.photoUrl);
  
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  return (
    <Link href={`/tasks/${task.id}`} className="block">
      <Card className="hover:shadow-md transition-shadow duration-300 ease-in-out cursor-pointer group animate-fade-in">
        <CardHeader>
          <CardTitle className="font-headline text-lg md:text-xl">{task.title}</CardTitle>
          <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              <span>{task.location.address}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{task.estimatedTime} min</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground line-clamp-2">{task.description}</p>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
            <div className="flex items-center gap-3">
                <Avatar>
                  {posterImage && <AvatarImage src={posterImage.imageUrl} alt={task.poster.name} data-ai-hint="person portrait" />}
                  <AvatarFallback>{getInitials(task.poster.name)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-semibold">{task.poster.name}</p>
                    <div className="flex items-center text-sm text-muted-foreground">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                        <span>{task.poster.rating} ({task.poster.tasksCompleted} tasks)</span>
                    </div>
                </div>
            </div>
            <div className="text-right">
                <div className="text-xl font-bold text-primary flex items-center">
                    <IndianRupee className="w-5 h-5" />{task.price}
                </div>
                 <Badge variant="secondary" className="mt-1">{task.category}</Badge>
            </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
