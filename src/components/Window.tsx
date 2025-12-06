import { Box, BoxProps, Text, useStdout } from "ink";
import React, { useEffect, useState } from "react";

export default function Window(
  props: BoxProps & {
    children?: React.ReactNode | undefined;
  }
) {
  const { children, ...rest } = props;
  const { stdout } = useStdout();
  return (
    <>
      <Box
        flexDirection="column"
        height={stdout.rows}
        width={stdout.columns}
        padding={0}
        {...rest}
      >
            {children}
      </Box>
    </>
  );
}
