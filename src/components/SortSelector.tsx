import {
  Button,
  MenuContent,
  MenuItem,
  MenuRoot,
  MenuTrigger,
} from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";

const SortSelector = () => {
  return (
    <MenuRoot>
      <MenuTrigger as={Button}>
        {"Order by: Relevance"} <BsChevronDown />
      </MenuTrigger>
      <MenuContent>
        <MenuItem value={"Relevance"}>Relevance</MenuItem>
        <MenuItem value={"Date added"}>Date added</MenuItem>
        <MenuItem value={"Name"}>Name</MenuItem>
        <MenuItem value={"Ralease date"}>Ralease date</MenuItem>
        <MenuItem value={"Popularity"}>Popularity</MenuItem>
        <MenuItem value={"Average rating"}>Average rating</MenuItem>
      </MenuContent>
    </MenuRoot>
  );
};

export default SortSelector;
