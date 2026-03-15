export function addAmazonAffiliateTag(amazonUrl: string): string {
  if (!amazonUrl) return '';
  
  const affiliateTag = process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG;
  
  if (!affiliateTag) return amazonUrl;
  
  try {
    const url = new URL(amazonUrl);
    url.searchParams.set('tag', affiliateTag);
    return url.toString();
  } catch (error) {
    // If URL is invalid, return as-is
    console.error('Invalid Amazon URL:', error);
    return amazonUrl;
  }
}

export function isAmazonUrl(url: string): boolean {
  if (!url) return false;
  
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.includes('amazon.com') || urlObj.hostname.includes('amzn.to');
  } catch {
    return false;
  }
}
