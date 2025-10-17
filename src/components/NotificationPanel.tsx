import { useEffect, useState } from "react";
import { CheckCircle2, AlertTriangle, MessageSquare, RefreshCw } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface NotificationProps {
	notifications: any[]
}

const NotificationPanel = ({ notifications }: NotificationProps) => {

	const getIcon = (type: string) => {
		switch (type) {
			case "success":
				return <CheckCircle2 className="w-4 h-4 text-tactical-green" />;
			case "warning":
				return <AlertTriangle className="w-4 h-4 text-threat-red" />;
			default:
				return <MessageSquare className="w-4 h-4 text-tactical-cyan" />;
		}
	};

	const getTextColor = (type: string) => {
		switch (type) {
			case "success":
				return "text-tactical-green";
			case "warning":
				return "text-threat-red";
			default:
				return "text-foreground";
		}
	};

	return (
		<div className="h-full bg-tactical-darker border-2 border-tactical-border flex flex-col">
			{/* Corner accents */}
			<div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-tactical-cyan"></div>
			<div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-tactical-cyan"></div>
			<div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-tactical-cyan"></div>
			<div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-tactical-cyan"></div>

			{/* Header */}
			<div className="p-4 border-b-2 border-tactical-border flex items-center justify-between">
				<div className="flex items-center gap-2">
					<div className="text-tactical-cyan text-lg font-mono uppercase tracking-wider font-bold">
						Squad Tango
					</div>
				</div>
				<RefreshCw className="w-4 h-4 text-tactical-cyan" />
			</div>

			{/* Notifications */}
			<ScrollArea className="flex-1">
				<div className="p-4 space-y-3 h-[70vh] overflow-auto">
					{notifications.map((notif) => (
						<div
							key={notif.id}
							className="p-3 bg-tactical-dark border border-tactical-border hover:border-tactical-cyan transition-colors"
						>
							<div className="flex items-start gap-3">
								<div className="mt-1">{getIcon(notif.type)}</div>
								<div className="flex-1 space-y-1">
									<div className="flex items-center justify-between">
										<div className="text-tactical-cyan text-xs font-mono uppercase">
											{notif.time} • {notif.sender}:
										</div>
									</div>
									<div className={`text-sm font-mono ${getTextColor(notif.type)}`}>
										"{notif.message}"
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</ScrollArea>
		</div>
	);
};

export default NotificationPanel;
