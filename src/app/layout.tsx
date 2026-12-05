import type { Metadata } from "next";
import "./globals.css";
import { PageShell } from "@/components/storefront";
export const metadata:Metadata={metadataBase:new URL("https://varel-website.vercel.app"),title:{default:"VAREL — Nature’s Finest. Thoughtfully Chosen.",template:"%s | VAREL"},description:"Discover VAREL’s considered collection of dry fruits and agricultural goodness. Thoughtfully chosen for everyday rituals and gifting.",openGraph:{title:"VAREL — Nature’s Finest. Thoughtfully Chosen.",description:"A considered collection of dry fruits and agricultural goodness.",type:"website"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><PageShell>{children}</PageShell></body></html>}