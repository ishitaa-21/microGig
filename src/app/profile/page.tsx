import AppLayout from '@/components/layout/AppLayout';
import { users } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { IndianRupee, Star, CheckCircle, Edit, BarChart } from 'lucide-react';

export default function ProfilePage() {
  const user = users.find((u) => u.id === 'user_1'); // Mock current user

  if (!user) {
    notFound();
  }

  const userImage = PlaceHolderImages.find(img => img.id === user.photoUrl);
  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase();

  const stats = [
    { name: 'Rating', value: user.rating.toFixed(1), icon: Star, color: 'text-yellow-500' },
    { name: 'Gigs Done', value: user.tasksCompleted, icon: CheckCircle, color: 'text-green-500' },
    { name: 'Earnings', value: user.earnings, icon: IndianRupee, color: 'text-primary' },
    { name: 'Trust Score', value: `${user.trustScore}%`, icon: BarChart, color: 'text-blue-500' },
  ];

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-6">
        <Card className="w-full max-w-2xl mx-auto">
          <CardHeader className="items-center text-center">
            <div className="relative">
                <Avatar className="w-28 h-28 border-4 border-background shadow-lg">
                {userImage && <AvatarImage src={userImage.imageUrl} alt={user.name} data-ai-hint="person portrait" />}
                <AvatarFallback className="text-4xl">{getInitials(user.name)}</AvatarFallback>
                </Avatar>
                <Button variant="outline" size="icon" className="absolute -bottom-2 -right-2 rounded-full bg-background">
                    <Edit className="w-4 h-4"/>
                </Button>
            </div>
            <div className="pt-4">
                <CardTitle className="text-3xl font-headline">{user.name}</CardTitle>
                <p className="text-muted-foreground">{user.phone}</p>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-center my-6">
              {stats.map((stat) => (
                <div key={stat.name} className="bg-accent/50 p-4 rounded-lg">
                  <stat.icon className={`mx-auto w-8 h-8 mb-2 ${stat.color}`} />
                  <p className="text-2xl font-bold">
                    {stat.name === 'Earnings' ? <span className="inline-flex items-center">{stat.value}</span> : stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.name}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
