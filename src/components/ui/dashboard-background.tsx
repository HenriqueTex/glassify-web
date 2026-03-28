/**
 * DashboardBackground — Ethereal Ledger / Lumina Dental Design System
 * Decorative background layer with iridescent spheres and soft gradients.
 * Specific to the Dashboard layout.
 */
export function DashboardBackground() {
	return (
		<div className="fixed inset-0 -z-10 bg-gradient-to-tr from-[#f1f4f6] via-[#f7f9fb] to-[#dde3e7]">
			<div className="absolute top-[10%] left-[5%] w-96 h-96 bg-gradient-to-br from-indigo-300/30 to-purple-400/30 rounded-full blur-3xl" />
			<div className="absolute bottom-[15%] right-[10%] w-[500px] h-[500px] bg-gradient-to-tl from-indigo-200/40 to-blue-300/20 rounded-full blur-[100px]" />
			<div className="absolute top-[40%] right-[20%] w-64 h-64 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full blur-[80px]" />
		</div>
	);
}
