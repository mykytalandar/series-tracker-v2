import HomePage from "@/features/home/components/HomePage";
import Header from "../../components/UI/Header/Header";
import Footer from "@/components/UI/Footer/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main className="mt-[20px]">
        <HomePage />
      </main>
      <Footer />
    </>
  );
}
