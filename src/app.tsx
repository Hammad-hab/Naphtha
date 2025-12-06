import React, { useEffect, useState } from "react";
import { Box, Text, useApp, useFocus, useInput, useStdout } from "ink";
import Window from "./components/Window";
import VolumeView from "./Views/VolumeView";
import CommandView from "./Views/CommandView";
import { FileContextProvider, Tree } from "./contexts/FileContext";
import { getInitialVolumeData, getVolumesData } from "./volume-tracker";
import FolderFileView from "./Views/FolderFileView";
import InfoView from "./Views/InfoView";
import { InfoContextProvider, Volume } from "./contexts/InfoContext";
import useGhostVolumes from "./hooks/useGhostDriving";

const drives = [
  { name: "Appledor", active: false, size: 500 },
  { name: "XF", active: true, size: 32 },
  { name: "Drive", active: false, size: 250 },
  { name: "New Volume", active: false, size: 500 },
  { name: "Portable", active: true, size: 64 },
  { name: "USB", active: true, size: 16 },
  { name: "USB K", active: true, size: 32 },
  { name: "USB E", active: true, size: 32 },
];

export default function App() {
  const {} = useFocus();
  const { exit } = useApp();
  const [index, setIndex] = useState(0);
  const [files, setFiles] = useState<Tree>({});
  const [enteredVolume, setVolume] = useState<Volume | null>(null);
  const [volumes] = useGhostVolumes();

  useInput((input, key) => {
    if (key.escape) {
      exit();
      console.clear();
    }

    if (key.rightArrow && index + 1 < volumes.length) {
      setIndex((prev) => prev + 1);
    }
    if (key.leftArrow) {
      if (enteredVolume) {
        setVolume(null);
      } else if (index - 1 >= 0) {
        setIndex((prev) => prev - 1);
      }
    }

    if (key.return) {
      setVolume(volumes[index]);
    }
  });

  const [, setDimensions] = useState({
    width: process.stdout.columns,
    height: process.stdout.rows,
  });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: process.stdout.columns,
        height: process.stdout.rows,
      });
    };
    process.stdout.on("resize", handleResize);
  }, []);

  return (
    <InfoContextProvider value={[enteredVolume, setVolume]}>
      <FileContextProvider value={[files, setFiles]}>
        <Window borderColor="cyan" borderStyle="round">
          {!enteredVolume && (
            <VolumeView selectedIndex={index} drives={volumes} />
          )}
          <InfoView volume={enteredVolume} />
          {enteredVolume && <FolderFileView files={enteredVolume.subs} />}
          <CommandView />
        </Window>
      </FileContextProvider>
    </InfoContextProvider>
  );
}
