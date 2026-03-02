export default function Navbar() {
    return (
        <nav className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-md border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
            <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
                <div className="font-bold text-xl tracking-tight text-foreground flex items-center gap-2">
                    {/* Logo mock */}
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-accent-from via-accent-mid to-accent-to"></div>
                    GeniCar
                </div>
                <div className="hidden md:flex gap-8 text-sm font-medium text-muted hover:[&>a]:text-foreground transition-colors">
                    <a href="#features">Features</a>
                    <a href="#demo">Flipbook</a>
                    <a href="#faq">FAQ</a>
                </div>
                <div className="flex gap-4">
                    <button className="text-sm font-medium text-muted hover:text-foreground hidden sm:block">
                        Log in
                    </button>
                    <button className="bg-foreground text-background text-sm px-5 py-2 rounded-pill font-medium hover:opacity-80 transition-opacity">
                        Get Demo
                    </button>
                </div>
            </div>
        </nav>
    );
}
