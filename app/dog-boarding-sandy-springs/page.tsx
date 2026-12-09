import { NeighborhoodPage, neighborhoodMetadata } from "@/components/neighborhood-page";

const slug = "dog-boarding-sandy-springs";

export const metadata = neighborhoodMetadata(slug);

export default function Page() {
  return <NeighborhoodPage slug={slug} />;
}
