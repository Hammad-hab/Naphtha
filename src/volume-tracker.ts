import fs from "fs-extra";
import initApp, { napthaDataPath } from "./init";
import { Volume } from "./hooks/useGhostDriving";

await initApp();
const createDirMetadata = async (
  dir: string,
): Promise<{ tree: any; }> => {
  const tree: Record<string, any> = {};
  const directoryChildren = await fs.promises.readdir(dir, {withFileTypes: true});
  await Promise.all(
    directoryChildren.map(async (child) => {
      if (child.name.startsWith(".") ) return;
      const path = `${dir}/${child.name}`;
      try {
        if (child.isDirectory()) {
          const { tree: subTree } = await createDirMetadata(
            path,
          );
          tree[child.name] = { ...subTree, _path: path };
        } else {
          tree[child.name] = { _path: path };
        }
      } catch (e) {}
    })
  );

  return { tree: { ...tree, _path: dir } };
};

const getVolumeSizeInfo = async (path: string) => {
  const stats = await fs.promises.statfs(path);
  const blockSize = stats.bsize;
  const freeBlockSize = stats.bfree;
  const blocks = stats.blocks;

  const totalSize = (blocks * blockSize) / (1000 * 1000 * 1000);
  const freeSize = (freeBlockSize * blockSize) / (1000 * 1000 * 1000);
  const usedSize =
    freeSize > totalSize ? -totalSize + freeSize : totalSize - freeSize;

  return {
    totalSize: totalSize.toFixed(2),
    freeSize,
    usedSize,
  };
};

const getInitialVolumeData = async () => {
  const exists = await fs.exists(napthaDataPath);
  if (exists) {
    const file = await fs.promises.readFile(napthaDataPath, "utf-8");
    const drives = JSON.parse(file);

    for (const driveName in drives) {
      drives[driveName].active = false;
    }

    return drives as Record<string, any>;
  } else {
    return {};
  }
};

const mergeVolumeData = (v1: Record<string, any>, v2: Record<string, any>) => ({
  ...v1,
  ...v2,
});

const getVolumesData = async () => {
  const directories = await fs.readdir("/Volumes/");
  let volumeMetadata: Record<string, any> = {};
  await Promise.all(
    directories.map(async (dirname) => {
      if (dirname === "Macintosh HD") return;
      const path = `/Volumes/${dirname}`;
      const data = await Promise.all([
        getVolumeSizeInfo(path),
        createDirMetadata(path)
      ])
      const info = data[0] 
      const tree = data[1].tree;
      volumeMetadata[dirname] = {
        subs: tree,
        active: true,
        name: dirname,
        size: info.totalSize,
        freeSize: info.freeSize
      };
    })
  );

  // TODO: add edge case to when old drives aren't connected
  // otherwise the ghost drives will be removed from drives.conf
  const exists = await fs.exists(napthaDataPath);
  if (!exists) {
    // first run on the machine
    // drive.conf hasn't been created or has been deleted
    await fs.promises.writeFile(napthaDataPath, JSON.stringify(volumeMetadata));
  } else {
    const oldVolumeData = await getInitialVolumeData();
    const mergedVolumeData = mergeVolumeData(oldVolumeData, volumeMetadata);
    const jsonString = JSON.stringify(mergedVolumeData);
    await fs.promises.writeFile(napthaDataPath, jsonString);
  }

  return volumeMetadata;
};

const convertVolumeMDataToDrive = (
  volumes: Awaited<ReturnType<typeof getVolumesData>>
) => {
  const vArrays: Array<Volume> = [];
  for (const volumeKey in volumes) {
    const el = volumes[volumeKey];
    vArrays.push(el);
  }
  return vArrays;
};

export {
  getVolumesData,
  createDirMetadata,
  getVolumeSizeInfo,
  getInitialVolumeData,
  convertVolumeMDataToDrive,
  mergeVolumeData,
};
