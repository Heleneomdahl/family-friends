import { FiBell } from "react-icons/fi";

const Header = () => {
  return (
    <header className="mt-6 flex justify-between">
      <h1 className="text-2xl font-semibold">FamilyFriends</h1>
      <FiBell size={25} />
    </header>
  );
};

export default Header;
