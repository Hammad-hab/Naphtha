import fs from "fs-extra"
import os from "os";
import path from "path";

const napthaPath = path.join(os.homedir(), ".naptha");
const napthaDataPath = `${napthaPath}/drive.conf`

const initApp = async () => {
    const doesExist = await fs.exists(napthaPath)
    if (!doesExist) {
        try {
            const napthaDir = await fs.mkdir(napthaPath)
            
        } catch(e) {
            console.error('Naptha Initialization failed. Cannot create staging space ~/.naptha')
            console.log(e)
        }
    }
}

export default initApp;
export {
    napthaPath,
    napthaDataPath
}
