import { Navbar } from "@/components/nav/Navbar";
import { GreetingOverlay } from "@/components/hero/GreetingOverlay";
import { Bot } from "@/components/hero/Bot";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Research } from "@/components/sections/Research";
import { Beyond } from "@/components/sections/Beyond";
import { Contact } from "@/components/sections/Contact";
import { CursorTrail } from "@/components/ui/CursorTrail";
import { NoiseOverlay } from "@/components/shared/NoiseOverlay";
import { Preloader } from "@/components/shared/Preloader";

export default function Home() {
  return (
    <>
      <Preloader />
      <CursorTrail />
      <NoiseOverlay />
      <Bot />
      <Navbar />

      <main>
        <section
          style={{
            position: "relative",
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <GreetingOverlay />
        </section>

        <div
          className="container"
          style={{
            paddingBottom: 128,
            display: "flex",
            flexDirection: "column",
            gap: 128,
          }}
        >
          <About />
          <Projects />
          <Skills />
          <Research />
          <Beyond />
        </div>

        <Contact />
      </main>
    </>
  );
}
