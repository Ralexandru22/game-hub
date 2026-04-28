import { HStack, Switch, Text } from "@chakra-ui/react";
import { useTheme } from "next-themes";

const ColorModeSwitch = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <HStack>
      <Text whiteSpace={"nowrap"}>Dark Mode</Text>
      <Switch.Root
        colorPalette="purple"
        checked={resolvedTheme === "dark"}
        onCheckedChange={(e: { checked: boolean }) =>
          setTheme(e.checked ? "dark" : "light")
        }
      >
        <Switch.HiddenInput />
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
      </Switch.Root>
    </HStack>
  );
};

export default ColorModeSwitch;
