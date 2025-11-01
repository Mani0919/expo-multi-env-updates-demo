import { version } from "./package.json";

const EAS_PROJECT_ID = "2b2df6e3-4e3d-4691-b8f7-34b16cd45d44";
const OWNER = "mani_0414";
const PROJECT_SLUG = "threeenvs";
const APP_NAME = "Three Env";
const BASE_BUNDLE_ID = "com.aits.envs";
const SCHEME = "threeenvs";

export default ({ config }) => {
  const ENV = process.env.EXPO_PUBLIC_APP_ENV ;


  const dynamic = getDynamicAppConfig(ENV);

  return {
    ...config,
    name: dynamic.name,
    slug: PROJECT_SLUG,
    version,
    orientation: "portrait",
    icon: dynamic.icon,
    scheme: dynamic.scheme,
    userInterfaceStyle: "automatic",
    newArchEnabled: true,

    ios: {
      supportsTablet: true,
      bundleIdentifier: dynamic.bundleIdentifier,
    },
    android: {
      adaptiveIcon: {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/images/android-icon-foreground.png",
        "backgroundImage": "./assets/images/android-icon-background.png",
        "monochromeImage": "./assets/images/android-icon-monochrome.png"
      },
      package: dynamic.packageName,
    },
    updates: {
      url: `https://u.expo.dev/${EAS_PROJECT_ID}`,
    },
    runtimeVersion: { policy: "appVersion" },
    extra: {
      eas: { projectId: EAS_PROJECT_ID },
      env: ENV,
    },
    web: {
      bundler: "metro",
      output: "static",
      favicon: "./assets/images/favicon.png",
    },
    plugins: [
      "expo-router",
      [
        "expo-splash-screen",
        {
          image: "./assets/images/splash-icon.png",
          imageWidth: 200,
          resizeMode: "contain",
          backgroundColor: "#ffffff",
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
    },
    owner: OWNER,
  };
};

function getDynamicAppConfig(env) {
  switch (env) {
    case "production":
      return {
        name: APP_NAME,
        bundleIdentifier: BASE_BUNDLE_ID,
        packageName: BASE_BUNDLE_ID,
        icon: "./assets/images/icon.png",
        scheme: SCHEME,
      };
    case "preview":
      return {
        name: `${APP_NAME} Preview`,
        bundleIdentifier: `${BASE_BUNDLE_ID}.preview`,
        packageName: `${BASE_BUNDLE_ID}.preview`,
        icon: "./assets/images/icon.png",
        scheme: `${SCHEME}-preview`,
      };
    default:
      return {
        name: `${APP_NAME} Dev`,
        bundleIdentifier: `${BASE_BUNDLE_ID}.dev`,
        packageName: `${BASE_BUNDLE_ID}.dev`,
        icon:"./assets/images/icon.png",
        scheme: `${SCHEME}-dev`,
      };
  }
}
