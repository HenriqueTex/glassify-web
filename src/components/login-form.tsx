"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { GlassInput } from "@/components/ui/glass-input";
import axiosInstance from "@/lib/axios";
import { setToken } from "@/lib/api-client";


/* ─── Validation Schema ──────────────────────────────────────── */
const loginSchema = z.object({
	email: z
		.string()
		.min(1, "E-mail é obrigatório.")
		.email("Informe um e-mail válido."),
	password: z
		.string()
		.min(8, "Senha deve ter no mínimo 8 caracteres."),
});

type LoginValues = z.infer<typeof loginSchema>;

/* ─── Component ──────────────────────────────────────────────── */
export function LoginForm() {
	const router = useRouter();
	const [showPassword, setShowPassword] = useState(false);
	const [loginError, setLoginError] = useState<string | null>(null);

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<LoginValues>({
		resolver: zodResolver(loginSchema),
	});

	async function onSubmit(values: LoginValues) {
		setLoginError(null);
		try {
			const { data } = await axiosInstance.post<{ token: string }>("/auth/login", values);
			setToken(data.token);
			router.push("/dashboard");
		} catch (err: any) {
			const message =
				err?.response?.data?.message ?? "Credenciais inválidas.";
			setLoginError(message);
		}
	}

	return (
		<GlassCard className="w-full max-w-lg p-8 md:p-12">
			{/* ── Brand Anchor ────────────────────────────────── */}
			<div className="mb-8 flex flex-col items-center text-center">
				<img
					src="/glassify.png"
					alt="Glassify Dental ERP"
					className="w-112 h-auto -mb-16 -mt-16 drop-shadow-lg"
				/>
				{/* <p className="text-on-surface-variant font-body text-sm tracking-wide">
					Acesse o painel da sua clínica.
				</p> */}
			</div>

			{/* ── Form ────────────────────────────────────────── */}
			<form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
				{/* Email */}
				<GlassInput
					label="Email Address"
					icon="mail"
					type="email"
					placeholder="name@example.com"
					autoComplete="email"
					errorMessage={errors.email?.message}
					{...register("email")}
				/>

				{/* Password */}
				<div className="space-y-2">
					<div className="flex justify-between items-center px-1">
						<label
							htmlFor="password"
							className="text-xs font-label font-bold uppercase tracking-widest text-on-surface-variant"
						>
							Password
						</label>
						<Link
							href="/forgot-password"
							className="text-xs font-label font-bold text-primary hover:text-primary-dim transition-colors"
						>
							Forgot Password?
						</Link>
					</div>
					<GlassInput
						id="password"
						icon="lock"
						type={showPassword ? "text" : "password"}
						placeholder="••••••••"
						autoComplete="current-password"
						errorMessage={errors.password?.message}
						rightElement={
							<button
								type="button"
								onClick={() => setShowPassword((v) => !v)}
								className="text-outline-variant hover:text-on-surface-variant transition-colors"
								aria-label={showPassword ? "Hide password" : "Show password"}
							>
								<span className="material-symbols-outlined text-xl">
									{showPassword ? "visibility_off" : "visibility"}
								</span>
							</button>
						}
						{...register("password")}
					/>
				</div>

				{/* Error message */}
				{loginError && (
					<p className="text-sm text-error font-semibold text-center">{loginError}</p>
				)}

				{/* Submit */}
				<GlassButton
					variant="glass"
					fullWidth
					type="submit"
					disabled={isSubmitting}
					className="group"
				>
					<span>{isSubmitting ? "Entering..." : "Login to Ledger"}</span>
					<span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">
						arrow_forward
					</span>
				</GlassButton>
			</form>



			{/* ── Sign Up ──────────────────────────────────────── */}
			<p className="mt-10 text-center text-sm font-body text-on-surface-variant">
				Don&apos;t have an account?{" "}
				<Link
					href="/register"
					className="font-bold text-secondary hover:text-secondary-dim transition-colors ml-1"
				>
					Create Access
				</Link>
			</p>
		</GlassCard>
	);
}
