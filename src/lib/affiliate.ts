/**
 * Appends the Amazon affiliate tag to a URL if it's an Amazon link.
 * @param url The product URL
 * @returns The URL with the affiliate tag appended if applicable
 */
export function getAffiliateLink(url: string): string {
    if (!url || url === '#') return url;

    const affiliateTag = process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG;

    if (!affiliateTag) return url;

    try {
        const urlObj = new URL(url);
        const hostname = urlObj.hostname.toLowerCase();

        // Check if it's an Amazon domain
        const isAmazon = hostname.includes('amazon.') || hostname === 'amzn.to' || hostname.includes('.amazon.');

        if (isAmazon) {
            urlObj.searchParams.set('tag', affiliateTag);
            return urlObj.toString();
        }
    } catch {
        // Fallback for relative URLs or invalid URLs
        if (url.startsWith('/') || !url.includes('://')) {
            return url;
        }

        // If it's a known Amazon domain but URL parsing failed for some reason
        if (url.includes('amazon.') || url.includes('amzn.to')) {
            const separator = url.includes('?') ? '&' : '?';
            return `${url}${separator}tag=${affiliateTag}`;
        }
    }

    return url;
}
