/**
 * Static endpoint that writes robots.txt at build time instead of serving it from public/.
 * It allows every crawler and names the sitemap.
 * It adds Daum's ownership line only when PUBLIC_DAUM_SITE_VERIFICATION is set, which it is not by default.
 */
import { DAUM_SITE_VERIFICATION_RAW } from '../config';
import { daumRobotsLine, robotsTxt } from '../lib/settings';

const SITE = 'https://opsightintel.com';

export function GET(): Response {
  return new Response(robotsTxt(SITE, daumRobotsLine(DAUM_SITE_VERIFICATION_RAW)), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
