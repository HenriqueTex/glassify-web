/**
 * IridescentBackground — Ethereal Ledger Design System
 * Decorative background layer with iridescent spheres and soft gradients.
 * Place fixed behind all content (z-0).
 */
export function IridescentBackground() {
	return (
		<div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
			{/* Primary sphere */}
			<div className="absolute top-[15%] left-[10%] w-[30vw] h-[30vw] rounded-full iridescent-sphere opacity-30 mix-blend-multiply" />
			{/* Secondary sphere */}
			<div className="absolute bottom-[5%] right-[5%] w-[40vw] h-[40vw] rounded-full iridescent-sphere-secondary opacity-25 mix-blend-screen" />
			{/* Small accent sphere */}
			<div className="absolute top-[50%] left-[-5%] w-48 h-48 rounded-full iridescent-sphere opacity-20" />
			{/* Gradient overlay */}
			<div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-primary-container/10 via-transparent to-secondary-container/10 opacity-50" />
			{/* Radial vignette */}
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(247,249,251,0.8)_100%)]" />
		</div>
	);
}
