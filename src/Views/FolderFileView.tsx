import { Box, Text, useInput, useStdout } from "ink";
import React, { useMemo, useState } from "react";
import { Sizes } from "../constants";

export default function FolderFileView({
  files,
}: {
  files: Record<string, any>;
}) {
  const { stdout } = useStdout();
  const totalHeight = Math.round(stdout.rows - 5);
  // Reserve space for path display
  const height = totalHeight - (files['_path'] ? 2 : 0);
  const [globalIndex, setGlobalIndex] = useState(0);
  const [sliceStart, setSliceStart] = useState(0);
  const [filesList, setFilesList] = useState<Record<string, any>>(files);
  
  const objectKeys = useMemo(() => {
    if (filesList) {
      return Object.keys(filesList).filter(key => key !== "_path");
    }
    return [];
  }, [filesList]);

  const maxIndex = Math.max(0, objectKeys.length - 1);

  useInput((_, key) => {
    if (key.upArrow) {
      setGlobalIndex((prev) => {
        const newIndex = Math.max(0, prev - 1);
        if (newIndex < sliceStart) {
          setSliceStart(newIndex);
        }
        return newIndex;
      });
    }
    if (key.downArrow) {
      setGlobalIndex((prev) => {
        const newIndex = Math.min(maxIndex, prev + 1);
        if (newIndex >= sliceStart + height) {
          setSliceStart(newIndex - height + 1);
        }
        return newIndex;
      });
    }
    if (key.return) {
      const objectKey = objectKeys[globalIndex];
      const element = filesList[objectKey];
      setFilesList(element);
      setGlobalIndex(0);
      setSliceStart(0);
    }
  });

  const sliceEnd = sliceStart + height;
  const visibleKeys = objectKeys.slice(sliceStart, sliceEnd);
 
  return (
    <Box flexDirection="column" width={"100%"} height={totalHeight} minWidth={0}>
      {/* Display path at the top, outside scrollable area */}
      {filesList['_path'] && (
        <Box width={"100%"} marginBottom={1} minWidth={0}>
          <Text dimColor wrap="truncate">{filesList['_path']}</Text>
        </Box>
      )}
      
      {/* Scrollable file list */}
      {objectKeys.length > 0 ? (
        visibleKeys.map((keyname, subindex) => {
          const actualIndex = sliceStart + subindex;
          return (
            <Box
              key={`${keyname}-${actualIndex}`}
              backgroundColor={globalIndex === actualIndex ? "cyan" : ""}
              width={"100%"}
              height={1}
              minWidth={0}
            >
              <Text wrap="truncate">{keyname}</Text>
            </Box>
          );
        })
      ) : (
        <Box width={"100%"} minWidth={0}>
          <Text dimColor>...Empty...</Text>
        </Box>
      )}
    </Box>
  );
}