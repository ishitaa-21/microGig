import Header from "./Header";
import BottomNav from "./BottomNav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 w-full max-w-4xl mx-auto pb-24 md:pb-8">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
