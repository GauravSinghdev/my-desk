import { Dispatch, SetStateAction } from "react";
import CrossComp from "./CrossComp";
import { iconTypes } from "./HomeSection";
import { motion } from "motion/react";

export default function Resume({
  setSelectedIcon,
}: {
  setSelectedIcon: Dispatch<SetStateAction<iconTypes>>;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.3,
        ease: "easeInOut",
      }}
      className="max-w-7xl mx-auto absolute inset-0 my-20 p-5"
    >
      <div className="flex flex-col h-full bg-accent-foreground text-white rounded-xl">
        <div className="flex justify-between p-3 items-center">
          <div />
          <div className="text-slate-400">Resume</div>
          <CrossComp setSelectedIcon={setSelectedIcon} />
        </div>
        <div className="flex-1 p-2 border-t border-pink-300">ResumeSlide</div>
      </div>
    </motion.div>
  );
}
