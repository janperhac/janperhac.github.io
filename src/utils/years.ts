/** Group dated entries by year, newest first. Undated entries are not supported. */
export function groupByYear<T extends { id: string; data: { date?: string } }>(entries: T[]) {
    const groups = new Map<string, T[]>();
    const sorted = [...entries].sort(
        (a, b) => (b.data.date ?? "").localeCompare(a.data.date ?? "") || a.id.localeCompare(b.id),
    );
    for (const entry of sorted) {
        const year = entry.data.date?.slice(0, 4);
        if (!year) throw new Error(`Missing date in "${entry.id}"`);
        groups.set(year, [...(groups.get(year) ?? []), entry]);
    }
    return [...groups].map(([year, items]) => ({ year, items }));
}
