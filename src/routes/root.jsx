import Swipers from "../Components/Swipers";
import RebderCard from "../Components/RebderCard";
import { useOutletContext } from "react-router-dom";

export default function Root() {
  const { selectedCategory } = useOutletContext();
  
  return (
    <>
      <Swipers />
      <RebderCard selectedCategory={selectedCategory} />
    </>
  );
}
