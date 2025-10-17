import { useState } from "react";

const TacticalMap = () => {
	return (
		<div className="relative w-full h-full bg-tactical-darker border-2 border-tactical-border overflow-hidden">
			{/* Corner accents */}
			<div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-tactical-cyan"></div>
			<div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-tactical-cyan"></div>
			<div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-tactical-cyan"></div>
			<div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-tactical-cyan"></div>

			{/* Grid background */}
			<div className="absolute inset-0 opacity-20">
				<svg width="100%" height="100%">
					<defs>
						<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
							<path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(var(--tactical-cyan))" strokeWidth="0.5" />
						</pattern>
					</defs>
					<rect width="100%" height="100%" fill="url(#grid)" />
				</svg>
			</div>

			{/* Center position indicator */}
			<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
				<div className="relative">
					{/* Command range circle */}
					<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border-2 border-tactical-cyan opacity-50"></div>

					{/* Center icon */}
					<div className="relative w-20 h-24 bg-tactical-dark border-2 border-tactical-cyan p-2">
						<svg viewBox="0 0 100 100" className="w-full h-full">
							<rect x="20" y="10" width="60" height="80" fill="hsl(var(--tactical-cyan))" opacity="0.3" />
							<rect x="35" y="20" width="30" height="60" fill="hsl(var(--tactical-cyan))" opacity="0.5" />
							<circle cx="50" cy="50" r="8" fill="hsl(var(--tactical-cyan))" />
						</svg>
					</div>
				</div>

				<div className="mt-2 text-tactical-cyan text-xs font-mono uppercase tracking-wider">
					YOU - SERGEANT PANUCHIT
				</div>

				<div className="mt-6 text-tactical-cyan text-xs font-mono">
					COMMAND RANGE
				</div>
				<div className="text-tactical-cyan text-sm font-mono font-bold">
					500m
				</div>
			</div>

			{/* Squad positions */}
			<div className="absolute top-16 left-20 flex items-center gap-2">
				<div className="w-8 h-6 bg-tactical-cyan/30 border border-tactical-cyan">
					<svg viewBox="0 0 100 60" className="w-full h-full">
						<rect x="10" y="10" width="80" height="40" fill="hsl(var(--tactical-cyan))" />
					</svg>
				</div>
				<div className="text-tactical-cyan text-xs font-mono uppercase">SQUAD TANGO</div>
			</div>

			<div className="absolute top-20 right-20 flex items-center gap-2">
				<div className="w-8 h-6 bg-tactical-cyan/30 border border-tactical-cyan">
					<svg viewBox="0 0 100 60" className="w-full h-full">
						<rect x="10" y="10" width="80" height="40" fill="hsl(var(--tactical-cyan))" />
					</svg>
				</div>
				<div className="text-tactical-cyan text-xs font-mono uppercase">SQUAD ALPHA</div>
			</div>

			{/* Threat markers */}
			<div className="absolute top-32 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
				<div className="w-8 h-8 border-2 border-threat-red bg-threat-red/20 flex items-center justify-center animate-pulse-glow">
					<span className="text-threat-red font-bold">!</span>
				</div>
				<div className="mt-1 text-threat-red text-xs font-mono uppercase">THREAT DETECTED</div>
			</div>

			<div className="absolute top-48 right-32 flex flex-col items-center">
				<div className="w-8 h-8 border-2 border-threat-red bg-threat-red/20 flex items-center justify-center animate-pulse-glow">
					<span className="text-threat-red font-bold">!</span>
				</div>
			</div>

			{/* Infantry support */}
			<div className="absolute bottom-32 left-16 flex items-center gap-2">
				<div className="w-6 h-6 bg-tactical-cyan/20 border border-tactical-cyan flex items-center justify-center">
					<div className="w-2 h-2 bg-tactical-cyan"></div>
				</div>
				<div className="text-tactical-cyan text-xs font-mono uppercase">INFANTRY SUPPORT</div>
			</div>

			<div className="absolute bottom-24 right-24 flex items-center gap-2">
				<div className="w-6 h-6 bg-tactical-cyan/20 border border-tactical-cyan flex items-center justify-center">
					<div className="w-2 h-2 bg-tactical-cyan"></div>
				</div>
				<div className="text-tactical-cyan text-xs font-mono uppercase">INFANTRY SUPPORT</div>
			</div>

			{/* Connection lines */}
			<svg className="absolute inset-0 w-full h-full pointer-events-none">
				<line x1="50%" y1="50%" x2="20%" y2="20%" stroke="hsl(var(--tactical-cyan))" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
				<line x1="50%" y1="50%" x2="80%" y2="25%" stroke="hsl(var(--tactical-cyan))" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
				<line x1="50%" y1="50%" x2="50%" y2="30%" stroke="hsl(var(--threat-red))" strokeWidth="2" opacity="0.7" />
			</svg>
		</div>
	);
};

export default TacticalMap;
