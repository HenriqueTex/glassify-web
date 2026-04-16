import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { AxiosProvider } from "@/providers/axios-provider";
import "./globals.css";

const manrope = Manrope({
	variable: "--font-manrope",
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
	title: "Ethereal Ledger — Your Digital Financial Sanctuary",
	description:
		"A premium glassmorphic finance experience. Manage your wealth in a sanctuary of clarity and elegance.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`${manrope.variable} h-full antialiased`}>
			<head>
				<link
					rel="stylesheet"
					href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
				/>
			</head>
			<body className="bg-surface text-on-surface min-h-full">
				<AxiosProvider>
					{children}
				</AxiosProvider>
			</body>
		</html>
	);
}
