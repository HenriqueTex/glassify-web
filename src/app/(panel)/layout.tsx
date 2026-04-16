import { TopNav } from "@/components/layout/top-nav";
import { SideNav } from "@/components/layout/side-nav";
import { DashboardBackground } from "@/components/ui/dashboard-background";

export default function PanelLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="min-h-screen relative flex flex-col">
			<DashboardBackground />
			{/* <TopNav /> */}
			<div className="grow flex flex-row items-start p-6 md:p-12 gap-4">
				<div className="shrink-0 sticky top-24">
					<SideNav />
				</div>
				<div className="grow flex items-center justify-center">
					{children}
				</div>
			</div>
		</div>
	);
}
