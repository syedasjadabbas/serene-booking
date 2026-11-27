import type { Metadata } from "next";
import EraHero from "./_components/EraHero";
import EraArch from "./_components/EraArch";
import EraPlace from "./_components/EraPlace";
import { Apartments, Band, Direct, GuestQuestions, TimeAtHotel } from "./_components/HotelSections";
import { hotelHome } from "./_lib/hotelHome";

import { isPastStay, parseStay } from "@/global/lib/stay";
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export const metadata: Metadata = {
  title: { absolute: `${hotelHome.title} · Serene Heights Hotels and Resorts` },
  description: "Furnished hotel apartments in the pines at 7,906 ft, two hours from Islamabad, with rooftop dining and a heated pool planned. Request your dates.",
};

// The hotel home (/hotels/nathia-gali) in the order of the client's Hotel home board: the opening (hero with
// the search), A hotel in the highlands (the sky arch), Apartments, Time at the hotel, Nathia Gali, Where
// Serene Heights takes guests, Why book with the hotel directly, Own a unit on the same site, Guest questions.
export default async function HomePage({ searchParams }: { searchParams: SearchParams }) {
  // Dates and guests can arrive in the URL (?checkIn&checkOut&adults…), e.g. from the group site's date bar;
  // pre-fill the hero search with them. Past or invalid dates are ignored.
  const raw = await searchParams;
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(raw)) if (typeof v === "string") params.set(k, v);
  const parsed = parseStay(params);
  const initial = parsed && !isPastStay(parsed) ? parsed : null;

  return (
    <>
      {/* One container: the tall hero photo runs on behind the start of the sky section. */}
      <div className="relative">
        <EraHero initial={initial} />
        <EraArch />
      </div>
      <Apartments />
      <TimeAtHotel />
      <EraPlace />
      <Band which="destinations" />
      <Direct />
      <Band which="own" />
      <GuestQuestions />
    </>
  );
}
