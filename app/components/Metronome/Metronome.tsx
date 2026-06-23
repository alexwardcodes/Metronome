import { useEffect } from "react";
import { Flex, Text } from "@chakra-ui/react";
import { motion, useAnimationControls } from "framer-motion";
import { TempoRange } from "../../ranges/ranges";
import { useMetronomeClick } from "@/app/hooks/useMetronomeClick";

const MotionFlex = motion(Flex);

export const Metronome = ({
  isStarted,
  range,
}: {
  isStarted: boolean;
  range: TempoRange;
}) => {
  const bpm = range.min;
  const beatDuration = 60 / bpm;

  const controls = useAnimationControls();

  useMetronomeClick(isStarted, bpm);

  useEffect(() => {
    if (isStarted) {
      controls.start({
        x: [0, 690, 0],
        transition: {
          duration: beatDuration * 2,
          ease: "linear",
          repeat: Infinity,
        },
      });
    } else {
      controls.stop();
      controls.set({ x: 0 });
    }
  }, [isStarted, beatDuration, controls]);

  return (
    <Flex
      direction="column"
      width="800px"
      height="200px"
      border="2px white solid"
      bgColor="black"
      color="white"
      alignItems="center"
      justifyContent="center"
      mb="30px"
    >
      <Flex
        direction="column"
        alignItems="center"
        justifyContent="center"
        mb="30px"
      >
        <Text fontSize="30px">{range.name}</Text>
        <Text fontSize="22px">{range.description}</Text>
        <Text as="h4" color="gold">
          BPM: {range.min} - {range.max}
        </Text>
      </Flex>

      <Flex
        width="90%"
        bgColor="white"
        opacity="0.8"
        borderRadius="25px"
        position="relative"
        height="30px"
        overflow="hidden"
      >
        <MotionFlex
          position="absolute"
          left={0}
          borderRadius="50%"
          width="30px"
          height="30px"
          bgColor="blue"
          animate={controls}
        />
      </Flex>
    </Flex>
  );
};
