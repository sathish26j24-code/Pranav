import { Capacitor, registerPlugin } from '@capacitor/core';

/**
 * Custom Capacitor Native Plugin implemented in Java:
 * android/app/src/main/java/com/helpria/community/HelpriaNativePlugin.java
 */
const HelpriaNative = registerPlugin('HelpriaNative');

export const isNativeAndroid = () =>
  Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';

export async function showNativeToast(message) {
  if (isNativeAndroid()) {
    try {
      await HelpriaNative.showNativeToast({ message });
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export async function shareHelpRequest({ title, text }) {
  if (isNativeAndroid()) {
    try {
      await HelpriaNative.shareHelpRequest({ title, text });
      return { shared: true, via: 'android-intent' };
    } catch {
      // fallback below
    }
  }

  if (navigator.share) {
    try {
      await navigator.share({ title, text });
      return { shared: true, via: 'web-share' };
    } catch {
      return { shared: false };
    }
  }

  if (navigator.clipboard) {
    await navigator.clipboard.writeText(`${title}\n\n${text}`);
    return { shared: true, via: 'clipboard' };
  }

  return { shared: false };
}

export async function getNativeDeviceInfo() {
  if (isNativeAndroid()) {
    try {
      return await HelpriaNative.getDeviceInfo();
    } catch {
      return null;
    }
  }
  return {
    platform: 'Web Browser',
    model: navigator.userAgent.includes('Mobile') ? 'Mobile Web' : 'Desktop Web',
    sdkVersion: 'N/A',
    appVersion: '1.0.0'
  };
}
