import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScrollFlipbook from "@/components/ScrollFlipbook";
import FeatureGrid from "@/components/FeatureGrid";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main>
                <Hero />
                <ScrollFlipbook />
                <FeatureGrid />
                <FAQ />
            </main>
            <Footer />
        </div>
    );
}
