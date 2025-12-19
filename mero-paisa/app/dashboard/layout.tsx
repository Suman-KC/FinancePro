// app/dashboard/layout.tsx
import Sidebar from "../components/Sidebar";
import Navbar from "../components/navbar";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
        <div className="hidden md:block">
              <Navbar />
            </div>
     
    <div className="min-h-screen flex flex-col md:flex-row">
       
      <Sidebar />
      <main className="flex-1 bg-slate-100 p-4 sm:p-6">
        {children}
      </main>
    </div>
    </div>
  );
}
