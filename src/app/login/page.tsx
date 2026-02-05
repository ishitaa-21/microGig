import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Phone, KeyRound } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LoginPage() {
  const logoImage = PlaceHolderImages.find(img => img.id === 'app-logo');

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            {logoImage && <Image src={logoImage.imageUrl} alt="MicroGigs Logo" width={64} height={64} className="rounded-full" data-ai-hint={logoImage.imageHint} />}
          </div>
          <CardTitle className="text-2xl font-headline">Welcome to MicroGigs</CardTitle>
          <CardDescription>Enter your phone number to get started</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="phone" type="tel" placeholder="+91 98765 43210" required className="pl-10" />
            </div>
          </div>
          <Button className="w-full">Send OTP</Button>
          <div className="space-y-2 hidden">
            <Label htmlFor="otp">Enter OTP</Label>
             <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="otp" type="text" placeholder="_ _ _ _ _ _" required className="pl-10 tracking-[1.5em] text-center" />
            </div>
          </div>
          <Button asChild className="w-full">
            <Link href="/">Login</Link>
          </Button>
           <p className="text-center text-xs text-muted-foreground pt-4">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
