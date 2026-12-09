import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
function assetVersion(name,ext){
 const data=readFileSync(new URL("../assets/"+name+"."+ext,import.meta.url));
 return createHash("sha1").update("blob "+data.length+"\0").update(data).digest("hex").slice(0,12);
}
export function lessonAssetVersion(ext){return assetVersion("lesson-unified",ext);}
export function demoAssetVersion(ext){return assetVersion("demonstracoes",ext);}
export function newLessonAssetVersion(){return assetVersion("new-lesson","css");}
