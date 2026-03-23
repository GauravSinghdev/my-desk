import { Dispatch, SetStateAction } from "react";
import { iconTypes } from "./HomeSection";

const CrossComp = ({
  setSelectedIcon,
}: {
  setSelectedIcon: Dispatch<SetStateAction<iconTypes>>;
}) => {
  return (
    <div className="flex gap-1">
      <div className="size-3.5 rounded-full bg-green-500" />
      <div className="size-3.5 rounded-full bg-yellow-500" />
      <div
        className="size-3.5 rounded-full bg-red-500"
        onClick={() => setSelectedIcon("Home")}
      />
    </div>
  );
};

export default CrossComp;
