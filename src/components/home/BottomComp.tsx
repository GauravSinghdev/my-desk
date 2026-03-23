import {
  GithubLogoIcon,
  HouseIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  PersonIcon,
  XLogoIcon,
} from "@phosphor-icons/react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { Dispatch, SetStateAction } from "react";
import { iconTypes } from "./HomeSection";

interface bottomTypes {
  name: string;
  icon: any;
  url: string;
}

// const bottomItems: bottomTypes[] = [
//   // {
//   //   name: "Home",
//   //   icon: <HouseIcon size={24} />,
//   //   url: "http://localhost:3000",
//   // },
//   {
//     name: "Twitter",
//     icon: <XLogoIcon size={24} />,

//     url: "https://x.com/codewithkara",
//   },
//   {
//     name: "LinkedIn",
//     icon: <LinkedinLogoIcon size={24} />,
//     url: "https://www.linkedin.com/in/gaurav-singh-898072176",
//   },
//   {
//     name: "Github",
//     icon: <GithubLogoIcon size={24} />,
//     url: "https://github.com/GauravSinghdev",
//   },
//   {
//     name: "Instagram",
//     icon: <InstagramLogoIcon size={24} />,
//     url: "https://www.instagram.com/gaurav_kalakoti_",
//   },
//   // {
//   //   name: "Projects",
//   //   icon: <AddressBookIcon size={24} />,
//   // },
//   // {
//   //   name: "About",
//   //   icon: <StackIcon size={24} />,
//   // },
//   // {
//   //   name: "Resume",
//   //   icon: <ReadCvLogoIcon size={24} />,
//   // },
// ];

const bottomItems: bottomTypes[] = [
  {
    name: "Portfolio",
    icon: <PersonIcon size={24} />,

    url: "https://codewithkara.com/",
  },
  {
    name: "Twitter",
    icon: <XLogoIcon size={24} className="text-white" />,
    url: "https://x.com/codewithkara",
  },
  {
    name: "LinkedIn",
    icon: <LinkedinLogoIcon size={24} className="text-[#0A66C2]" />,
    url: "https://www.linkedin.com/in/gaurav-singh-898072176",
  },
  {
    name: "Github",
    icon: <GithubLogoIcon size={24} className="text-[#6e40c9]" />,
    url: "https://github.com/GauravSinghdev",
  },
  {
    name: "Instagram",
    icon: <InstagramLogoIcon size={24} className="text-[#E1306C]" />,
    url: "https://www.instagram.com/gaurav_kalakoti_",
  },
];

const BottomComp = ({
  setSelectedIcon,
}: {
  setSelectedIcon: Dispatch<SetStateAction<iconTypes>>;
}) => {
  return (
    <div className="bg-black text-white rounded-xl p-3 flex gap-5 items-center w-fit mx-auto my-2 border-2 border-pink-300">
      {bottomItems.map((item) => (
        <Tooltip key={item.name}>
          <TooltipTrigger
            className="cursor-pointer shadow-xl"
            onClick={() => window.open(item.url, "_blank")}
          >
            {item.icon}
          </TooltipTrigger>
          <TooltipContent className="mb-3">
            <p>{item.name}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
};

export default BottomComp;
