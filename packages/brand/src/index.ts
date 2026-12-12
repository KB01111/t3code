// Fork-owned brand constants for Helios Code. Kept dependency-free so every
// surface imports the same strings and upstream syncs touch only this file.
export const BRAND = {
  displayName: "Helios Code",
  shortName: "Helios Code",
  slug: "helios-code",
  publisher: "KB01111",
  repositoryUrl: "https://github.com/KB01111/helios-code",
  websiteUrl: "https://github.com/KB01111/helios-code",
  desktopAppId: "com.kb01111.helios-code",
  iosBundleId: "com.kb01111.helios-code",
  androidPackage: "com.kb01111.helioscode",
  scheme: "helios-code",
  devScheme: "helios-code-dev",
  previewScheme: "helios-code-preview",
  cliName: "helios-code",
  homeEnvVar: "HELIOS_CODE_HOME",
  legacyHomeEnvVar: "T3CODE_HOME",
  homeDirName: ".helios-code",
  legacyHomeDirName: ".t3",
  connectName: "Helios Connect",
  unofficialNotice:
    "Helios Code is an unofficial, independent fork based on the T3 Code source code. It is not affiliated with, endorsed by, or maintained by T3 Tools, Inc.",
  plainTextCredit: "An unofficial fork based on the T3 Code source code",
} as const;
