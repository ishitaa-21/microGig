import { tasks, users } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import AppLayout from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { IndianRupee, MapPin, Clock, Star, CheckCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Task, User } from '@/lib/types';
import Link from 'next/link';

export default function TaskDetailsPage({ params }: { params: { id: string } }) {
  const task = tasks.find((t) => t.id === params.id) as Task | undefined;

  if (!task) {
    notFound();
  }

  const poster = users.find((u) => u.id === task.postedBy) as User;
  const taskImage = PlaceHolderImages.find(img => task.images && img.id === task.images[0]);
  const posterImage = PlaceHolderImages.find(img => img.id === poster.photoUrl);
  
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            {taskImage && (
              <div className="w-full h-64 md:h-96 relative rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={taskImage.imageUrl}
                  alt={task.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint={taskImage.imageHint}
                  className="transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            )}
            
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl md:text-3xl font-headline">{task.title}</CardTitle>
                <div className="flex items-center text-muted-foreground text-sm pt-2">
                  <Badge variant="secondary">{task.category}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base text-foreground/80">{task.description}</p>
              </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="text-xl font-headline">Gig Poster</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-4">
                        <Avatar className="w-16 h-16">
                            {posterImage && <AvatarImage src={posterImage.imageUrl} alt={poster.name} data-ai-hint="person portrait" />}
                            <AvatarFallback>{getInitials(poster.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-bold text-lg">{poster.name}</p>
                            <div className="flex items-center gap-4 text-muted-foreground text-sm">
                                <div className="flex items-center">
                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                                    <span>{poster.rating} rating</span>
                                </div>
                                <div className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                                    <span>{poster.tasksCompleted} tasks completed</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
          </div>

          <div className="md:col-span-1 space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <div className="flex justify-between items-baseline">
                    <CardTitle className="text-xl font-headline">Gig Details</CardTitle>
                    <div className="text-3xl font-bold text-primary flex items-center">
                        <IndianRupee className="w-7 h-7" />{task.price}
                    </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-foreground/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-1 text-primary shrink-0" />
                  <div>
                    <h4 className="font-semibold">Location</h4>
                    <p>{task.location.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 mt-1 text-primary shrink-0" />
                  <div>
                    <h4 className="font-semibold">Estimated Time</h4>
                    <p>{task.estimatedTime} minutes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Button size="lg" className="w-full text-lg h-14 rounded-full shadow-lg">
                Accept Gig for <IndianRupee className="w-5 h-5 mx-1" />{task.price}
            </Button>
            <Button variant="outline" className="w-full" asChild>
                <Link href="/">Back to Gigs</Link>
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
