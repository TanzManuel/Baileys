//=======================================================//
import { proto } from "../../WAProto/index.js";
import { platform, release } from "os";
//=======================================================//
const PLATFORM_MAP = {
  aix: "AIX",
  darwin: "Mac OS",
  win32: "Windows",
  android: "Android",
  freebsd: "FreeBSD",
  openbsd: "OpenBSD",
  sunos: "Solaris",
  linux: "Ubuntu"
};
//=======================================================//
export const Browsers = {
  ubuntu: (browser = "Chrome") => ["Ubuntu", browser, "22.04.4"],
  macOS: (browser = "Desktop") => ["Mac OS", browser, "14.4.1"],
  baileys: (browser = "Chrome") => ["Baileys", browser, "6.5.0"],
  windows: (browser = "Chrome") => ["Windows", browser, "10.0.22631"],
  iOS: (browser = "Safari") => ["iOS", browser, "18.2"],
  appropriate: (browser = "Chrome") => [PLATFORM_MAP[platform()] || "Ubuntu", browser, release()]
};
//=======================================================//
export const getPlatformId = (browser) => {
  const platformType = proto.DeviceProps.PlatformType[(browser || "CHROME").toUpperCase()];
  return platformType ? platformType.toString() : "1";
};
//=======================================================//
