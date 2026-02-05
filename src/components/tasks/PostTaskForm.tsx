'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertTriangle, IndianRupee, Loader2, Sparkles, Upload } from 'lucide-react';
import { getPriceSuggestion } from '@/app/actions';
import { TaskCategory } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  suggestedPriceRange: '',
  reasoning: '',
  isTaskSafe: true,
  safetyConcerns: '',
  error: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Post Gig
    </Button>
  );
}

export default function PostTaskForm() {
  const [state, formAction] = useFormState(getPriceSuggestion, initialState);
  const { toast } = useToast();

  const formRef = useRef<HTMLFormElement>(null);

  const debouncedFormAction = useDebouncedCallback(() => {
    if (formRef.current) {
      const formData = new FormData(formRef.current);
      const description = formData.get('description') as string;
      const title = formData.get('title') as string;
      if (description && description.length >= 10 && title && title.length >= 5) {
        formAction(formData);
      }
    }
  }, 1000);
  
  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.error,
      })
    }
  }, [state.error, toast])

  return (
    <form ref={formRef} action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Task Title</Label>
        <Input id="title" name="title" placeholder="e.g., Fix a leaking tap" required minLength={5} onChange={debouncedFormAction} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Task Description</Label>
        <Textarea
          id="description"
          name="description"
          placeholder="Describe the task in detail. What needs to be done?"
          required
          minLength={10}
          className="min-h-[120px]"
          onChange={debouncedFormAction}
        />
      </div>

      {state.suggestedPriceRange && (
         <Alert className="bg-accent/50 border-accent">
          <Sparkles className="h-4 w-4 text-primary" />
          <AlertTitle className="font-semibold text-primary">AI Suggestion</AlertTitle>
          <AlertDescription>
            We suggest a price of <strong>{state.suggestedPriceRange}</strong>. {state.reasoning}
          </AlertDescription>
        </Alert>
      )}

      {state.isTaskSafe === false && state.safetyConcerns && (
        <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Safety Warning</AlertTitle>
            <AlertDescription>{state.safetyConcerns}</AlertDescription>
        </Alert>
      )}


      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select name="category" defaultValue={TaskCategory.Other} onValueChange={debouncedFormAction}>
            <SelectTrigger id="category">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {Object.values(TaskCategory).map((cat) => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Your Price (₹)</Label>
          <div className="relative">
            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="price" name="price" type="number" placeholder="e.g., 200" required className="pl-8" defaultValue={state.suggestedPriceRange?.split('-')[0].replace('₹', '') || ''} />
          </div>
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="images">Upload Images (Optional)</Label>
        <div className="flex items-center justify-center w-full">
            <Label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-background hover:bg-accent">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-3 text-muted-foreground"/>
                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                    <p className="text-xs text-muted-foreground">PNG, JPG or GIF (MAX. 800x400px)</p>
                </div>
                <Input id="dropzone-file" type="file" className="hidden" />
            </Label>
        </div> 
      </div>
      
      <SubmitButton />
    </form>
  );
}
