import type { APIContext } from 'astro';

// The visitor's IP address. Vercel's adapter supplies `clientAddress`; the AWS Amplify
// adapter does not, and Astro then throws on access, so fall back to the first
// X-Forwarded-For entry set by the CDN.
export function clientIp(ctx: Pick<APIContext, 'clientAddress' | 'request'>): string {
  try {
    if (ctx.clientAddress) return ctx.clientAddress;
  } catch {
    // clientAddress is not available with this adapter.
  }
  return ctx.request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '';
}
