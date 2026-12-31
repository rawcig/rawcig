import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Rawh | Neang Sokdara — Portfolio",
  description: "Portfolio of Neang Sokdara — MIS student in Phnom Penh building full-stack web apps with Next.js, Laravel and Spring Boot.",
  keywords: ["portfolio", "developer", "next.js", "react", "laravel", "spring boot", "web development", "Cambodia"],
  authors: [{ name: "Neang Sokdara" }],
  openGraph: {
    title: "Rawh | Neang Sokdara — Portfolio",
    description: "Full-stack web projects, self-hosting notes and video editing work by Neang Sokdara.",
    type: "website",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F5F7" },
    { media: "(prefers-color-scheme: dark)", color: "#1C1C1E" },
  ],
};

// Applies the saved theme before first paint, so there is no light/dark flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(!t){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${jakarta.variable} ${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
