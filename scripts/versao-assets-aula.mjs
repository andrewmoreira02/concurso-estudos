import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
export function lessonAssetVersion(ext){
 const data=readFileSync(new URL("../assets/lesson-unified."+ext,import.meta.url));
 return createHash("sha1").update("blob "+data.length+"\0").update(data).digest("hex").slice(0,12);
}
