import { Button } from "@chakra-ui/react";

export const StartButton = ({
  onClick,
  startValue,
}: {
  onClick: () => void;
  startValue: boolean;
}) => {
  return (
    <Button
      onClick={onClick}
      width="150px"
      borderRadius="25px"
      border="2px white solid"
      bgColor="black"
      color="white"
    >
      {startValue ? "Stop" : "Start"}
    </Button>
  );
};
