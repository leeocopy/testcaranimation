import type { Metadata } from 'next';
import { Inter, Urbanist } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const urbanist = Urbanist({
    subsets: ['latin'],
    variable: '--font-urbanist',
    weight: ['600', '700', '800', '900']
});

export const metadata: Metadata = {
    title: 'Quora Premium Machine',
    description: 'Quora-style Premium Landing',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${urbanist.variable} font-sans antialiased`}>
                {children}
            </body>
        </html>
    );
}
