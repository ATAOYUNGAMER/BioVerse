import { useEffect, useState } from 'react';

/**
 * Device capability profile used by 3D labs so they adapt to phones, tablets,
 * laptops, desktops and classroom touch boards without separate code paths.
 */
export interface DeviceProfile {
  /** True when the primary input can be touch (phone, tablet, touch board, touch laptop). */
  isTouch: boolean;
  /** True on phones and tablets (includes iPadOS which reports a desktop UA). */
  isMobile: boolean;
  /** True when GPU/memory is limited and heavy effects should be reduced. */
  isLowPower: boolean;
  /** Maximum devicePixelRatio to use for WebGL renderers on this device. */
  maxPixelRatio: number;
}

function detectDeviceProfile(): DeviceProfile {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return { isTouch: false, isMobile: false, isLowPower: false, maxPixelRatio: 2 };
  }
  try {
    const ua = navigator.userAgent || '';
    const coarsePointer =
      typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
    const maxTouchPoints = navigator.maxTouchPoints ?? 0;
    const isTouch = coarsePointer || maxTouchPoints > 0 || 'ontouchstart' in window;
    const isMobile =
      /Android|iPhone|iPod|iPad|Mobile|Silk|Kindle/i.test(ua) ||
      (/Macintosh/i.test(ua) && maxTouchPoints > 1);
    const cores = navigator.hardwareConcurrency ?? 8;
    const memory =
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const isLowPower = memory <= 4 || cores <= 4 || (isMobile && memory <= 6);
    const maxPixelRatio = isLowPower ? 1 : isMobile ? 1.5 : 2;
    return { isTouch, isMobile, isLowPower, maxPixelRatio };
  } catch {
    return { isTouch: false, isMobile: false, isLowPower: false, maxPixelRatio: 2 };
  }
}

let cachedProfile: DeviceProfile | null = null;

/** Returns the cached device profile (safe to call during render). */
export function getDeviceProfile(): DeviceProfile {
  if (!cachedProfile) cachedProfile = detectDeviceProfile();
  return cachedProfile;
}

/** React hook wrapper around getDeviceProfile. */
export function useDeviceProfile(): DeviceProfile {
  const [profile, setProfile] = useState<DeviceProfile>(() => getDeviceProfile());
  useEffect(() => {
    setProfile(getDeviceProfile());
  }, []);
  return profile;
}
