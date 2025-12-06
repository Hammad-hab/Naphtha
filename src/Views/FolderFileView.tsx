import { Box, Text, useInput, useStdout } from "ink";
import React, { useMemo, useState } from "react";
import { Sizes } from "../constants";

export default function FolderFileView({
  files,
}: {
  files: Record<string, any>;
}) {
  const { stdout } = useStdout();
  const [index, setIndex] = useState(0);
  const [filesList, setFilesList] = useState<Record<string, any>>(files);
  // const [info, setInfo] = useInfo()
  const objectKeys = useMemo(() => {
    if (filesList) return Object.keys(filesList);
    else return [];
  }, [filesList]);

  useInput((_, key) => {
    if (key.upArrow) {
      setIndex((prev) => prev - 1);
    }
    if (key.downArrow) {
      setIndex((prev) => prev + 1);
    }
    if (key.return) {
      const objectKey = objectKeys[index];
      const element = filesList[objectKey];
      setFilesList(element);
      setIndex(0);
    }
  });
  const height = Math.round(stdout.rows * Sizes.FileView);
  return (
    <Box flexDirection="column" width={"100%"} height={height}>
      {objectKeys.length - 1 > 0 ? (
        objectKeys.map((keyname, subindex) => (
          <Box
            backgroundColor={
              index === subindex && keyname !== "_path" ? "cyan" : ""
            }
            width={"100%"}
            marginTop={keyname === "_path" ? 1 : 0}
          >
            <Text
              color={
                index === subindex && keyname !== "_path" ? "black" : "white"
              }
              dimColor={keyname === "_path"}
            >
              {keyname === "_path" ? filesList["_path"] : keyname}
            </Text>
          </Box>
        ))
      ) : (
        <>
        
          <Box width={"100%"}>
            <Text dimColor>...Empty...</Text>
          </Box>
          <Box width={"100%"} marginTop={1}>
            <Text dimColor>{filesList['_path']}</Text>
          </Box>
        </>
      )}
    </Box>
  );
}
