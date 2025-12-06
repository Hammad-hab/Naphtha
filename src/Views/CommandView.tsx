import { Box, Text, useInput, useStdout } from "ink";
import React from "react";
import { Sizes } from "../constants";

export default function CommandView() {

  return (
    <Box
      height={1}
      width="100%"
      alignSelf="flex-start"
      flexDirection="row"
      gap={5}
      backgroundColor={'white'}
    >
      <Text color={'black'} bold>Back (←)</Text>
      <Text color={'black'} bold>Enter Dir (ENTER)</Text>
      <Text color={'black'} bold>Copy (C)</Text>
      <Text color={'black'} bold>Paste (P)</Text>
      <Text color={'black'} bold>MOVE (M)</Text>
      <Text color={'black'} bold>Cancel Action (X)</Text>
      <Text color={'black'} bold>Exit (ESC)</Text>
    </Box>
  );
}
