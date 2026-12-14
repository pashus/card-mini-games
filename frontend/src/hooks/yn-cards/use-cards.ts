import { cardsQueries } from "@/api";
import type { IYnCardsParams } from "@/types";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function useCards(params: IYnCardsParams) {
  return useQuery({
    queryKey: ["cards", params],
    queryFn: () => cardsQueries.getCards(params),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
  });
}
