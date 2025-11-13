import Fav from "./Fav";
import Link from "next/link";
import { FiHome } from "react-icons/fi";
import { LuMessageCircle } from "react-icons/lu";
import { GoPerson } from "react-icons/go";

const Footer = () => {
  return (
    <footer className="sticky bottom-0 mt-6 flex justify-evenly bg-white bg-white/80 py-8">
      <Link href="/">
        <FiHome size={25} color={"gray"} />
      </Link>
      <Link href="/">
        {" "}
        <Fav size={25} color={"gray"} />
      </Link>
      <LuMessageCircle size={25} color={"gray"} />

      <GoPerson size={25} color={"gray"} />
    </footer>
  );
};

export default Footer;
