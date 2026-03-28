import { GlassButton } from "@/components/ui/glass-button";

export interface SocialProvider {
	id: string;
	name: string;
	iconSrc: string;
}

interface SocialButtonProps {
	provider: SocialProvider;
	onClick?: () => void;
	className?: string;
}

/**
 * SocialButton — Ethereal Ledger Design System
 * Glass-style OAuth button for Google, Apple, Github etc.
 */
export function SocialButton({ provider, onClick, className }: SocialButtonProps) {
	return (
		<GlassButton
			variant="social"
			onClick={onClick}
			aria-label={`Continue with ${provider.name}`}
			className={className}
		>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img
				src={provider.iconSrc}
				alt={provider.name}
				width={20}
				height={20}
				className="w-5 h-5"
			/>
		</GlassButton>
	);
}

interface SocialLoginGroupProps {
	providers: SocialProvider[];
	className?: string;
}

/**
 * SocialLoginGroup — renders a grid of SocialButtons with a divider above.
 */
export function SocialLoginGroup({ providers, className }: SocialLoginGroupProps) {
	return (
		<div className={className}>
			{/* Divider */}
			<div className="flex items-center gap-4 mb-6">
				<div className="h-px flex-1 bg-white/30" />
				<span className="text-[10px] font-label font-bold uppercase tracking-widest text-outline">
					Or continue with
				</span>
				<div className="h-px flex-1 bg-white/30" />
			</div>

			{/* Provider grid */}
			<div
				className="grid gap-4"
				style={{ gridTemplateColumns: `repeat(${providers.length}, 1fr)` }}
			>
				{providers.map((provider) => (
					<SocialButton key={provider.id} provider={provider} />
				))}
			</div>
		</div>
	);
}
