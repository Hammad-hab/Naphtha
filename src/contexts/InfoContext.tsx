import { createContext, useContext, Dispatch, SetStateAction } from "react";

interface Info {
  subs: any;
  active: boolean;
  name: string;
  size: number;
  freeSize: number;
}


interface Volume  {
  subs: any;
  active: boolean;
  name: string;
  size: number;
  freeSize: number;
}
const InfoContext = createContext<[Info | null, Dispatch<SetStateAction<Info | null>>]>([
  null,
  () => {},
]);

const useInfo = () => useContext(InfoContext);
const InfoContextProvider = InfoContext.Provider;

export { InfoContext, useInfo, InfoContextProvider };
export type {
  Volume
}