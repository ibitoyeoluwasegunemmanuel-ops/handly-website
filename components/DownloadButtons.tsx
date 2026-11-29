'use client';
import { trackDownloadClick } from '@/lib/analytics';
import { Apple, Play } from 'lucide-react';
const APP_STORE_URL = 'https://apps.apple.com/ng/app/handly-app/id6778122913';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.handly.app';
export default function DownloadButtons() {
 const handleAppStoreClick = async () => {
  await trackDownloadClick('app_store');
  window.open(APP_STORE_URL, '_blank', 'noopener,noreferrer');
 };
 const handlePlayStoreClick = async () => {
  await trackDownloadClick('google_play');
  window.open(PLAY_STORE_URL, '_blank', 'noopener,noreferrer');
 };
 return (
  <div className="flex flex-col justify-center gap-3 sm:flex-row">
   <button onClick={handleAppStoreClick} className="button-dark"><Apple size={18} /> Download on App Store</button>
   <button onClick={handlePlayStoreClick} className="button-outline"><Play size={18} /> Get it on Google Play</button>
  </div>
 );
}
