import { CityPage, cityMetadata } from "@/components/city-page";

const slug = "dog-boarding-lithia-springs";

export const metadata = cityMetadata(slug);

export default function Page() {
  return <CityPage slug={slug} />;
}
