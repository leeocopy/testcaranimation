export default function Footer() {
    return (
        <footer className="border-t border-border bg-background pt-16 pb-8 px-6">
            <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center">
                {/* Logo mock */}
                <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-foreground mb-8">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-accent-from via-accent-mid to-accent-to"></div>
                    GeniCar
                </div>

                <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-sm font-medium text-muted mb-16 hover:[&>a]:text-foreground transition-colors">
                    <a href="#discover">Discover</a>
                    <a href="#features">Features</a>
                    <a href="#demo">Flipbook</a>
                    <a href="#faq">FAQ</a>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                </div>

                <p className="text-xs text-muted">
                    © {new Date().getFullYear()} GeniCar Inc. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
