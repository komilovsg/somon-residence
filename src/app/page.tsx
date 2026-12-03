import About from "@/components/About";
import Contacts from "@/components/Contacts";
import FloorPicker from "@/components/FloorPicker";
import HeroScene from "@/components/HeroScene";

export default function Home() {
  return (
    <main>
      <HeroScene />
      <About />
      <FloorPicker />
      <Contacts />
    </main>
  );
}
