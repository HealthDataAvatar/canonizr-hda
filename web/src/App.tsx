import { Header } from "./components/Header";
import { Holding } from "./components/Holding";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="flex flex-1 items-center">
        <Holding />
      </main>
      <Footer />
    </div>
  );
}
