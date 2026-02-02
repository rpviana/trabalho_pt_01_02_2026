import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { type AnalysisItem } from "@shared/schema";

export function useAnalysis(stanzaIndex?: number) {
  return useQuery<AnalysisItem[]>({
    queryKey: [api.analysis.list.path, stanzaIndex],
    queryFn: async () => {
      const res = await fetch(`${api.analysis.list.path}?t=${Date.now()}`);
      if (!res.ok) throw new Error("Failed to fetch analysis data");
      return api.analysis.list.responses[200].parse(await res.json());
    },
    select: (data) => stanzaIndex !== undefined
      ? data.filter(item => item.stanzaIndex === stanzaIndex)
      : data
  });
}
