import { IridescentBackground } from "@/components/ui/iridescent-background";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
	return (
		<>
			<IridescentBackground />

			<main className="relative z-10 flex min-h-screen items-center justify-center p-6 md:p-12">
				<LoginForm />
			</main>

			{/* Decorative corner — desktop only */}
			<div className="fixed top-0 right-0 p-12 hidden lg:block pointer-events-none select-none">
				<div className="text-right">
					<div className="text-4xl font-headline font-extrabold text-on-surface/5 tracking-tighter mb-2">
						01001010
					</div>
					<div className="text-sm font-label text-on-surface/10 tracking-[0.5em] uppercase">
						Secured by Quantum
					</div>
				</div>
			</div>

			{/* Footer links */}
			<footer className="fixed bottom-0 left-0 right-0 pb-6 flex justify-center gap-6 z-10">
				<a href="#" className="text-[10px] font-label font-bold uppercase tracking-widest text-outline hover:text-primary transition-colors">
					Privacy Policy
				</a>
				<a href="#" className="text-[10px] font-label font-bold uppercase tracking-widest text-outline hover:text-primary transition-colors">
					Terms of Service
				</a>
				<a href="#" className="text-[10px] font-label font-bold uppercase tracking-widest text-outline hover:text-primary transition-colors">
					Support
				</a>
			</footer>
		</>
	);
}
