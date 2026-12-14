import { cardsQueries } from "@/api";
import type { IYnCardSuggestionsParams } from "@/types";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function useCardSuggestions(
  params: IYnCardSuggestionsParams,
  enabled = true,
) {
  return useQuery({
    queryKey: ["card-suggestions", params],
    queryFn: () => cardsQueries.getCardSuggestions(params),
    placeholderData: keepPreviousData,
    enabled,
  });
}
