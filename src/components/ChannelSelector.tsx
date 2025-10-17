import { useState } from "react";
import { Button } from "@/components/ui/button";

type Channel = "crew" | "platoon" | "company";

interface ChannelSelectorProps {
  onChannelChange: (channel: Channel) => void;
}

const ChannelSelector = ({ onChannelChange }: ChannelSelectorProps) => {
  const [activeChannel, setActiveChannel] = useState<Channel>("platoon");

  const handleChannelClick = (channel: Channel) => {
    setActiveChannel(channel);
    onChannelChange(channel);
  };

  return (
    <div className="flex gap-4 w-full justify-center">
      <Button
        variant={activeChannel === "crew" ? "tactical-active" : "tactical"}
        className="flex-1 h-16 relative"
        onClick={() => handleChannelClick("crew")}
      >
        Crew Intercom
      </Button>
      
      <div className="relative flex-1">
        <Button
          variant={activeChannel === "platoon" ? "tactical-active" : "tactical"}
          className="w-full h-16"
          onClick={() => handleChannelClick("platoon")}
        >
          Platoon Net
        </Button>
        {activeChannel === "platoon" && (
          <div className="absolute -top-2 -right-2 px-2 py-1 bg-tactical-green text-background text-xs font-mono uppercase">
            ACTIVE<br />42GHZ
          </div>
        )}
      </div>
      
      <Button
        variant={activeChannel === "company" ? "tactical-active" : "tactical"}
        className="flex-1 h-16"
        onClick={() => handleChannelClick("company")}
      >
        Company CMD
      </Button>
    </div>
  );
};

export default ChannelSelector;
