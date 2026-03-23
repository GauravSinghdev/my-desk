import { Dispatch, SetStateAction } from "react";
import CrossComp from "./CrossComp";
import { iconTypes } from "./HomeSection";
import { motion } from "motion/react";
import { FolderIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";

const projectsArr = [
  {
    name: "Byte Log",
    url: "https://bytelog.codewithkara.com",
  },
  {
    name: "Forge UI",
    url: "https://ui.forge.codewithkara.com",
  },
  {
    name: "Karazon",
    url: "https://karazon.supxdevs.com",
  },
  {
    name: "Rabbit",
    url: "https://rabbitype.codewithkara.com",
  },
];

export default function Project({
  setSelectedIcon,
}: {
  setSelectedIcon: Dispatch<SetStateAction<iconTypes>>;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      exit={{ opacity: 0, scale: 0 }}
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
          <div className="text-slate-400">Projects</div>
          <CrossComp setSelectedIcon={setSelectedIcon} />
        </div>
        <div className="flex gap-2 h-full p-2 border-t border-pink-300 bg-black text-sm">
          {projectsArr.map((proj) => (
            <div
              key={proj.name}
              onClick={() => window.open(proj.url, "_blank")}
              className="flex flex-col items-center size-fit text-center cursor-pointer p-2 hover:bg-gray-700 rounded"
            >
              <FolderIcon size={38} />
              <div>{proj.name}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
