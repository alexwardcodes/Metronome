"use client";
import { useState } from "react";
import {
  ChakraProvider,
  createSystem,
  defaultConfig,
  defineConfig,
  Flex,
} from "@chakra-ui/react";
import { StartButton } from "./components/StartButton/StartButton";
import { Metronome } from "./components/Metronome/Metronome";
import { TempoMenu } from "./components/TempoMenu/TempoMenu";
import { ranges } from "./ranges/ranges";

const config = defineConfig({
  theme: {
    tokens: {
      colors: {},
    },
  },
});

const system = createSystem(defaultConfig, config);

export default function Home() {
  const [rangeToUse, setRangeToUse] = useState(ranges[0]);
  const [isStarted, setIsStarted] = useState(false);
  

  return (
    <ChakraProvider value={system}>
      <Flex direction="column" width="100vw" height="100vh" alignItems="center" justifyContent="center">
        <Metronome isStarted={isStarted} range={rangeToUse}/>
        <Flex direction="column" gap="30px" alignItems="center" justifyContent="center">
          <TempoMenu ranges={ranges} onClick={setRangeToUse}/>
          <StartButton
            onClick={() => setIsStarted((prevVal) => !prevVal)}
            startValue={isStarted}
          />
        </Flex>
      </Flex>
    </ChakraProvider>
  );
}
