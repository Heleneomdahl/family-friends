"use client";
import useStore from "../store/favorits";
import { FaRegStar, FaStar } from "react-icons/fa6";

const Fav = ({ id }) => {
  const { favorite, toggleFavorite } = useStore();

  console.log(favorite);
  if (favorite.includes(id)) {
    console.log("Favorite:", id);
    return (
      <FaStar size={25} color={"#FFD700"} onClick={() => toggleFavorite(id)} />
    );
  } else {
    console.log("Not Favorite:", id);
    return (
      <FaRegStar size={25} color={"gray"} onClick={() => toggleFavorite(id)} />
    );
  }
};

export default Fav;
