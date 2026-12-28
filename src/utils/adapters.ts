import type { ListingItem, DetailItem } from "../types";

export function formatDate(dateValue: string | Date | undefined): string | undefined {
    if (!dateValue) return undefined;
    if (typeof dateValue === "string" && /^\d{4}$/.test(dateValue)) return dateValue;
    const date = typeof dateValue === 'string' ? new Date(dateValue) : dateValue;
    if (isNaN(date.getTime())) return undefined;
    const hasDay = typeof dateValue === 'string' && /^\d{4}-\d{2}-\d{2}/.test(dateValue);
    return date.toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: hasDay ? 'numeric' : undefined, timeZone: 'UTC' });
}

export function getListingItem(entry: any, collection?: string): ListingItem {
    const d = entry.data;
    
    return {
        title: d.title,
        description: d.description,
        date: formatDate(d.date),
        authors: d.author,
        extraInput: d.journal || [d.event, d.venue].filter(Boolean).join(', ') || d.institution || [d.role, d.grant, d.period].filter(Boolean).join(' · ') || undefined,
        tags: d.tags || [],
        externalUrl: d.external_url,
        image: d.image,
    };
}

export function getDetailItem(entry: any, collection: string): DetailItem {
    const listing = getListingItem(entry, collection);
    
    return {
        ...listing,
        backHref: collection === 'posts' ? '/posts' : `/${collection}`,
    };
}