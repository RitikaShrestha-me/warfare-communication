import { useState, useEffect } from "react";
import TacticalMap from "@/components/TacticalMap";
import PushToTalk from "@/components/PushToTalk";
import ChannelSelector from "@/components/ChannelSelector";
import NotificationPanel from "@/components/NotificationPanel";
import { toast } from "sonner";

const storedNotifications: Notification[] = [
	{
		id: "5",
		time: "17:32",
		sender: "FROM COMMAND HQ",
		message: "Unit Alpha, confirm location.",
		type: "message",
	},
	{
		id: "6",
		time: "17:33",
		sender: "FROM ALPHA",
		message: "We’re positioned 2 clicks north of Ridgepoint.",
		type: "message",
	},
	{
		id: "7",
		time: "17:34",
		sender: "SYSTEM",
		message: "Thermal signature detected near sector E-12.",
		type: "warning",
	},
	{
		id: "8",
		time: "17:35",
		sender: "TO COMMAND HQ",
		message: "Copy. Engaging target with precision rounds.",
		type: "message",
	},
	{
		id: "9",
		time: "17:36",
		sender: "FROM COMMAND HQ",
		message: "All units, maintain radio silence for 2 minutes.",
		type: "warning",
	},
	{
		id: "10",
		time: "17:38",
		sender: "FROM TANGO",
		message: "Transmission successful. Enemy neutralized.",
		type: "success",
	},
];

interface Notification {
	id: string;
	time: string;
	sender: string;
	message: string;
	type: "success" | "warning" | "message";
}

const Index = () => {
	const [isTransmitting, setIsTransmitting] = useState(false);
	const [activeChannel, setActiveChannel] = useState<"crew" | "platoon" | "company">("platoon"); const [currentIndex, setCurrentIndex] = useState(0);

	const [notifications, setNotifications] = useState<Notification[]>([
		{
			id: "4",
			time: "16:39",
			sender: "SYSTEM",
			message: "THREAT DETECTED: GRID C7",
			type: "warning",
		},
		{
			id: "3",
			time: "16:31",
			sender: "FROM PLATOON",
			message: "Affirmative, engaging",
			type: "message",
		},
		{
			id: "2",
			time: "16:31",
			sender: "TO PLATOON",
			message: "Move to dig 6",
			type: "message",
		},
		{
			id: "1",
			time: "16:30",
			sender: "PLATOON",
			message: "TRANSMISSION SUCCESSFUL",
			type: "success",
		},
	]);

	const addNextNotification = () => {
		if (currentIndex < storedNotifications.length) {
			setNotifications((prev) => [
				storedNotifications[currentIndex],
				...prev,
			]);
			setCurrentIndex(currentIndex + 1);
		} else {
			console.log("No more notifications to add.");
		}
	};

	const handleTalkStart = () => {
		setIsTransmitting(true);
		toast.success(`Broadcasting on ${activeChannel.toUpperCase()} channel`, {
			duration: 2000,
		});
	};

	const handleTalkEnd = () => {
		setIsTransmitting(false);
		addNextNotification()
	};

	const handleChannelChange = (channel: "crew" | "platoon" | "company") => {
		setActiveChannel(channel);
		toast.info(`Switched to ${channel.toUpperCase()} channel`);
	};

	return (
		<div className="h-screen w-screen overflow-hidden bg-background flex flex-col">
			{/* Main content area */}
			<div className="flex-1 flex gap-4 p-4">
				{/* Left side - Map */}
				<div className="flex-[2] relative">
					<TacticalMap />

					{/* Push to Talk button - floating bottom left */}
					<div className="absolute bottom-8 left-8 z-10">
						<PushToTalk onTalkStart={handleTalkStart} onTalkEnd={handleTalkEnd} />
					</div>
				</div>

				{/* Right side - Notifications */}
				<div className="flex-1 relative">
					<NotificationPanel notifications={notifications} />
				</div>
			</div>

			{/* Bottom controls */}
			<div className="p-4 border-t-2 border-tactical-border bg-tactical-dark">
				<ChannelSelector onChannelChange={handleChannelChange} />
			</div>
		</div>
	);
};

export default Index;
