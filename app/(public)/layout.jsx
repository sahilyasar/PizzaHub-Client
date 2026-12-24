import Footer from "@/components/home/footer"
import Navbar from "@/components/home/navbar"

export default function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-[1440px] space-y-6 px-5 py-5 md:space-y-7 md:px-8 md:py-8 lg:space-y-9 lg:px-[min(5.55vw,80px)] lg:py-[min(5.55vw,80px)]">
        {children}
      </main>
      <Footer />
    </>
  )
}
