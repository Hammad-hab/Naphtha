import { Box, Text } from "ink";
import React from "react";
import { useInfo } from "../contexts/InfoContext";

export default function InfoView({ volume }: { volume: any }) {
  const [info] = useInfo();
  return (
    <Box height={1} width="100%" flexDirection="row" gap={5} marginBottom={2}>
      {volume && (
        <>
          <Box marginLeft={1}>
            <Text bold color={"cyan"} dimColor>
              Drive: {info?.name}
            </Text>
          </Box>
          <Text bold>{'['}</Text>
          <Text color={"cyan"}>{info?.active ? "Active" : "Ghost Drive"}</Text>
          <Text bold>{']'}</Text>
          <Text color={"cyanBright"}>{info?.size}</Text>
          <Text bold>|</Text>
          <Text color={!info?.freeSize ? "red" : 'cyanBright'}>{info?.freeSize ?? 'Error: FreeSize fetch failed. Problem will resolve automatically when the drives are reconnected'}</Text>

        </>
      )}
    </Box>
  );
}
