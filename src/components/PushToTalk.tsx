import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mic } from "lucide-react";

interface PushToTalkProps {
  onTalkStart: () => void;
  onTalkEnd: () => void;
}

const PushToTalk = ({ onTalkStart, onTalkEnd }: PushToTalkProps) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleMouseDown = () => {
    setIsPressed(true);
    onTalkStart();
  };

  const handleMouseUp = () => {
    setIsPressed(false);
    onTalkEnd();
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        variant="ptt"
        size="icon"
        className="w-32 h-32 rounded-full relative"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
      >
        <Mic className="w-12 h-12" />
        {isPressed && (
          <div className="absolute inset-0 rounded-full border-4 border-tactical-green animate-ping"></div>
        )}
      </Button>
      <div className="text-tactical-green text-xs font-mono uppercase tracking-wider">
        Press to Talk
      </div>
      {isPressed && (
        <div className="px-4 py-1 bg-tactical-green/20 border border-tactical-green text-tactical-green text-xs font-mono uppercase">
          VOICE COMMAND ACTIVE
        </div>
      )}
    </div>
  );
};

export default PushToTalk;
