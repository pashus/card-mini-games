import { cardsQueries } from "@/api";
import type { ApiError, IYnCardStatus, IYnCardResponse } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

type UpdateCardStatusVariables = {
  id: number;
  status: Exclude<IYnCardStatus, "PENDING">;
};

export function useUpdateCardStatus() {
  const queryClient = useQueryClient();

  return useMutation<
    IYnCardResponse,
    AxiosError<ApiError>,
    UpdateCardStatusVariables
  >({
    mutationFn: ({ id, status }) => cardsQueries.updateCardStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
      queryClient.invalidateQueries({ queryKey: ["card-suggestions"] });
    },
    onError: (error) => {
      console.error("Ошибка при обновлении статуса карточки", error);
    },
  });
}
