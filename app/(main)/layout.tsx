import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import UserInfo from "@/components/user/user";


export default function Mainlayout({ children }: { children: React.ReactNode }) {
  return (
    <div >
      <Navbar />
      

      <main className=" bg-gray-50">
        {children}
      </main>

      <Footer />
    </div>
  );
}
