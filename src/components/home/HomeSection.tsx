"use client";

import {
  AddressBookIcon,
  NotepadIcon,
  ReadCvLogoIcon,
  StackIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import Project from "./Projects";
import About from "./About";
import Resume from "./Resume";
import BottomComp from "./BottomComp";
import { AnimatePresence } from "motion/react";
import Notepad from "./Notepad";

export type iconTypes = "Home" | "Projects" | "About" | "Resume" | "Notepad";

interface homeSecType {
  name: iconTypes;
  icon: any;
}

const homeSecArr: homeSecType[] = [
  {
    name: "Projects",
    icon: <StackIcon size={32} />,
  },
  {
    name: "About",
    icon: <AddressBookIcon size={32} />,
  },
  {
    name: "Resume",
    icon: <ReadCvLogoIcon size={32} />,
  },
  {
    name: "Notepad",
    icon: <NotepadIcon size={32} />,
  },
];

const HomeSection = () => {
  const [selectedIcon, setSelectedIcon] = useState<iconTypes>("Home");
  return (
    <section className="relative bg-transparent h-screen px-5 py-30">
      <div
        className={`flex flex-col gap-5 ${
          selectedIcon !== "Home" ? "pointer-events-none" : ""
        }`}
      >
        {homeSecArr.map((ele) => (
          <div
            key={ele.name}
            onClick={() => setSelectedIcon(ele.name)}
            className="p-2 w-16 flex flex-col gap-1 items-center cursor-pointer rounded group"
          >
            <div className="drop-shadow-md group-hover:scale-110 transition-transform">
              {ele.icon}
            </div>

            <span className="text-normal text-black font-bold text-center leading-tight">
              {ele.name}
            </span>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <BottomComp setSelectedIcon={setSelectedIcon} />
      </div>

      <AnimatePresence>
        {selectedIcon === "Projects" ? (
          <Project setSelectedIcon={setSelectedIcon} />
        ) : selectedIcon === "About" ? (
          <About setSelectedIcon={setSelectedIcon} />
        ) : selectedIcon === "Resume" ? (
          <Resume setSelectedIcon={setSelectedIcon} />
        ) : selectedIcon === "Notepad" ? (
          <Notepad setSelectedIcon={setSelectedIcon} />
        ) : null}
      </AnimatePresence>
    </section>
  );
};

export default HomeSection;
