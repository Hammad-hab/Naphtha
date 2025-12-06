import React, { useEffect, useState } from "react";
import { convertVolumeMDataToDrive, getInitialVolumeData, getVolumesData, mergeVolumeData } from "../volume-tracker";
import { useInput } from "ink";
import { Volume } from "../contexts/InfoContext";



const useGhostVolumes = (): [Volume[], React.Dispatch<React.SetStateAction<Volume[]>>] => {
  const [shouldReload, setShouldReload] = useState(false)
  const [volumes, setVolumes] = useState<Volume[]>([]);
  useInput((input) => {
    if (input === 'r') {
      setShouldReload(!shouldReload)
    }
  })
  useEffect(() => {
    (async () => {      
    
      const cachedVolumeData = await getInitialVolumeData();
      const cachedVolumeArray = convertVolumeMDataToDrive(cachedVolumeData)
      setVolumes(cachedVolumeArray);


      const freshVolumeData = await getVolumesData()
      const mergedVolumeData = mergeVolumeData(cachedVolumeData, freshVolumeData)
      const freshVolumeArray = convertVolumeMDataToDrive(mergedVolumeData)
      setVolumes(freshVolumeArray);

    })();
  }, [shouldReload]);

  return [volumes, setVolumes]
};


export default useGhostVolumes
export type {
    Volume
}