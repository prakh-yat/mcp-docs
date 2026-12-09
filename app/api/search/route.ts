import { source } from "@/lib/source";
import { createFromSource } from "fumadocs-core/search/server";

// Search index built from the same source the sidebar uses, so every
// integration page is findable by name, provider or credential type.
export const { GET } = createFromSource(source);
