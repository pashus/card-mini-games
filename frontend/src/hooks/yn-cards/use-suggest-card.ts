import { cardsQueries } from "@/api";
import type { ApiError, IYnCardResponse } from "@/types";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";

export function useSuggestCard() {
  return useMutation<IYnCardResponse, AxiosError<ApiError>, FormData>({
    mutationFn: (data: FormData) => cardsQueries.suggestCard(data),
    onError: (error) => {
      console.error("Ошибка при отправке предложения данетки", error);
    },
  });
}
