import { cardsQueries } from "@/api";
import type { IYnCardsAdminParams } from "@/types";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function useCardsAdmin(params: IYnCardsAdminParams, enabled = true) {
  return useQuery({
    queryKey: ["cards-admin", params],
    queryFn: () => cardsQueries.getCardsAdmin(params),
    placeholderData: keepPreviousData,
    enabled,
  });
}
