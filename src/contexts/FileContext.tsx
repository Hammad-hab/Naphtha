import {
  createContext,
  useContext,
  Dispatch,
  SetStateAction,
} from "react";

type Tree = Record<string, any>;
const FileContext = createContext<[Tree, Dispatch<SetStateAction<Tree>>]>([
  {},
  () => {},
]);

const useFiles = () => useContext(FileContext);
const FileContextProvider = FileContext.Provider;

export { FileContext, useFiles, FileContextProvider };

export type { Tree };
