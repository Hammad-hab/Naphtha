import { Box, Text, useStdout } from "ink";
import React from "react";
import { Sizes } from "../constants";
import Drive from "../components/Drive";

export default function VolumeView({
  selectedIndex,
  drives,
}: {
  selectedIndex: number;
  drives: {
    subs: any;
    active: boolean;
    name: string;
    size: number;
  }[];
}) {
  const { stdout } = useStdout();
  const height = Math.round(stdout.rows * Sizes.FileView);

  return (
    <Box width="100%" height={height} flexDirection="column">
      <Box width="100%" flexDirection="row">
        {drives.map((drive, index) => (
          <Drive
            name={drive.name}
            active={drive.active}
            size={drive.size}
            selected={index === selectedIndex}
          />
        ))}
      </Box>
    </Box>
  );
}
