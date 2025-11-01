# 🚀 Expo Multi-Environment Setup with EAS Updates

This project demonstrates how to configure and manage **multiple environments** (`development`, `preview`, and `production`) in an Expo app using **EAS Build** and **EAS Update**.

With this setup, you can:
- Create separate builds for each environment.
- Publish **OTA (Over-The-Air)** updates without rebuilding.
- Keep your staging and production releases completely isolated.

---

## 📦 Project Overview

| Environment | EAS Channel | EAS Branch | Build Profile | Example Bundle ID / Package | Purpose |
|--------------|--------------|-------------|----------------|-----------------------------|----------|
| Development | `development` | `development` | `dev` | `com.aits.envs.dev` | Internal testing |
| Preview | `preview` | `preview` | `preview` | `com.aits.envs.preview` | QA / staging |
| Production | `production` | `production` | `production` | `com.aits.envs` | Live app |

---

## 🧩 Features

- 🌐 Environment-specific configuration via `app.config.ts`
- ⚙️ Dynamic app name, icon, and bundle ID per environment
- 🔄 EAS Update channels for OTA deployment
- 📱 Easy switching between environments
- 🧠 Typed routes enabled (`expo-router`)

---



