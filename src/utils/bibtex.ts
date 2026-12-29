import type { CollectionEntry } from "astro:content";

const escape = (text: string) => text.replace(/[&%$#_]/g, "\\$&");

const ascii = (text: string) =>
    text.normalize("NFD").replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

/** Splits "Venue 14(3), 588–601" into venue, volume, issue and pages. */
function parseVenue(journal: string, isJournal: boolean) {
    const [, name, pages] = journal.match(/^(.*), (\d+(?:–\d+)?)$/) ?? [, journal, undefined];
    if (!isJournal) return { name, pages };
    const [, venue, volume, number] = name!.match(/^(.*?) (\d+)(?:\((\d+)\))?$/) ?? [, name];
    return { name: venue, volume, number, pages };
}

export function toBibtex({ data }: CollectionEntry<"publications">): string {
    const { title, author = "", date = "", journal = "", type, doi, external_url } = data;
    const authors = author.split(", ");
    const surname = authors[0].replace(/^(?:\p{L}+\. ?)+/u, "");
    const word = title.split(/[^\p{L}\p{N}]+/u).filter((part) => part.length > 3).slice(0, 2).join("");
    const key = ascii(surname) + date.slice(0, 4) + ascii(word);
    const { name, volume, number, pages } = parseVenue(journal, type === "journal");
    const kind = { journal: "article", conference: "inproceedings", preprint: "misc" }[type];
    const venueField = { journal: "journal", conference: "booktitle", preprint: "howpublished" }[type];

    const fields: [string, string | undefined][] = [
        ["title", `{${escape(title)}}`],
        ["author", escape(authors.join(" and "))],
        [venueField, name && escape(name)],
        ["volume", volume],
        ["number", number],
        ["pages", pages?.replace("–", "--")],
        ["year", date.slice(0, 4)],
        ["doi", doi],
        ["url", doi || external_url?.includes("scholar.google") ? undefined : external_url],
    ];
    const body = fields.filter(([, value]) => value).map(([field, value]) => `  ${field} = {${value}}`);
    return `@${kind}{${key},\n${body.join(",\n")}\n}`;
}
