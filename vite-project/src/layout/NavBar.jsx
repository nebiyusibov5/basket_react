import { useContext } from "react";
import { Link } from "react-router-dom";
import { MainContext } from "../context/MainProvaider";

function NavBar() {
  const { basket } = useContext(MainContext);

  return (
    <div>
      <Link to={"/"}>home</Link> ...---...
      <Link to={"basketPages"}>basket {basket.length}</Link>
    </div>
  );
}

export default NavBar;
