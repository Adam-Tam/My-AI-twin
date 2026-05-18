import { Navbar } from "@/components/layout/Navbar";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar />
      <main className="flex-1 flex flex-col">{children}</main>
      <footer className="border-t py-6 bg-muted/20">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Adam Tamchacht. Bilingual Engineering Student.
        </div>
      </footer>
    </div>
  );
}
