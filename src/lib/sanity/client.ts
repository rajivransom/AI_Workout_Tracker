import { createClient } from "@sanity/client";
import imageurlBuilder from "@sanity/image-url";


const config = createClient({
    projectId: "ruydy5g6",
    dataset: "production",
    apiVersion: "2024-01-01",
    useCdn: false,
});
export const client = createClient(config as any);
const adminConfig = { ...config, token: process.env.SANITY_API_TOKEN };
export const adminClient = createClient(adminConfig);
const builder = imageurlBuilder(config);
export const urlFor = (source: string) => builder.image(source);