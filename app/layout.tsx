import type {Metadata} from "next";
import "./globals.css";

export const metadata: Metadata = {title:"SponsorSprint — local NIL pitch studio", description:"A fictional, deterministic demo for turning athlete evidence into a local sponsor pitch."};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
