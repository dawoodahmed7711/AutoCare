import Navbar from "@/app/Components/Navbar/page";
import AdminNav from '@/app/Components/AdminNav/page'

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
     <AdminNav/>

      <div className="flex-1 min-w-0">

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}