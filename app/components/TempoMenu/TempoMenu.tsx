import { Button, Menu, Portal } from "@chakra-ui/react";
import { TempoRange } from "../../ranges/ranges";

export const TempoMenu = ({
  ranges,
  onClick,
}: {
  ranges: TempoRange[];
  onClick: (arg0: TempoRange) => void;
}) => {
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button color="white">Select Tempo Range</Button>
      </Menu.Trigger>

      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            {ranges.map((range) => (
              <Menu.Item key={range.name} value={range.name} onClick={() => onClick(range)}>
                {range.name} ({range.min} - {range.max})
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};
