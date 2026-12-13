export type InstallMethod = "homebrew" | "unix" | "windows";

export function revideDownloads(version: string) {
  const base = `https://github.com/codersauce/red/releases/download/${version}/revide-`;
  return {
    appleSilicon: base + "aarch64-apple-darwin.zip",
    macIntel: base + "x86_64-apple-darwin.zip",
    windowsX64: base + "x86_64-pc-windows-msvc-setup.exe",
    linuxX64: base + "x86_64-unknown-linux-gnu.tar.gz",
  };
}

export interface InstallMethodDetails {
  label: string;
  command: string;
  aria: string;
}

export function installMethods(origin: string): Record<InstallMethod, InstallMethodDetails> {
  return {
    homebrew: {
      label: "Homebrew",
      command: "brew install codersauce/tap/red",
      aria: "Copy Homebrew install command",
    },
    unix: {
      label: "macOS + Linux",
      command: `curl -fsS ${origin}/install.sh | sh`,
      aria: "Copy macOS and Linux install command",
    },
    windows: {
      label: "Windows",
      command: `irm ${origin}/install.ps1 | iex`,
      aria: "Copy Windows PowerShell install command",
    },
  };
}

export function detectInstallMethod(platform: string, userAgent = ""): InstallMethod | null {
  const signature = `${platform} ${userAgent}`.toLowerCase();
  if (signature.includes("iphone") || signature.includes("ipad") || signature.includes("android")) {
    return null;
  }
  if (signature.includes("win")) return "windows";
  if (signature.includes("mac")) return "unix";
  if (signature.includes("linux")) return "unix";
  return null;
}
