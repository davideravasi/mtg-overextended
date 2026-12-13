import { useQuery } from "@tanstack/react-query";
import libraryUrl from "@/data/card-library.json?url";
import { prepareLibrary, type CardExport } from "@/lib/card-library";

export function useCardLibrary() {
  return useQuery({
    queryKey: ["card-library", libraryUrl],
    queryFn: async ({ signal }) => {
      const response = await fetch(libraryUrl, { signal });
      if (!response.ok) throw new Error("Could not load the card library");
      return prepareLibrary((await response.json()) as CardExport);
    },
    staleTime: Infinity,
    retry: 1,
    structuralSharing: false,
  });
}
