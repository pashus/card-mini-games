import { api } from "@/api";
import {
  ADMIN_CARDS_LIMIT_BASE,
  ID_SORT_BASE,
  NAME_SORT_BASE,
  PAGE_BASE,
  PUB_CARDS_LIMIT_BASE,
} from "@/constants";
import type {
  IYnCardResponse,
  IYnCardStatus,
  IYnCardsAdminParams,
  IYnCardsParams,
  IYnCardsResponse,
  IYnDeleteCardResponse,
} from "@/types";

export const cardsQueries = {
  getCard: async (id: string) => {
    const res = await api.get<IYnCardResponse>(`/yes-no-cards/${id}`);
    return res.data;
  },

  getCards: async ({
    page = PAGE_BASE,
    limit = PUB_CARDS_LIMIT_BASE,
    idSort = ID_SORT_BASE,
    nameSort = NAME_SORT_BASE,
  }: IYnCardsParams) => {
    const res = await api.get<IYnCardsResponse>("/yes-no-cards", {
      params: { page, limit, idSort, nameSort },
    });
    return res.data;
  },

  getCardsAdmin: async ({
    page = PAGE_BASE,
    limit = ADMIN_CARDS_LIMIT_BASE,
    idSort = ID_SORT_BASE,
    nameSort = NAME_SORT_BASE,
    status = "PUBLISHED",
  }: IYnCardsAdminParams) => {
    const res = await api.get<IYnCardsResponse>("/yes-no-cards/admin", {
      params: { page, limit, idSort, nameSort, status },
    });
    return res.data;
  },

  createCard: async (data: FormData) => {
    const res = await api.post<IYnCardResponse>("/yes-no-cards", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  suggestCard: async (data: FormData) => {
    const res = await api.post<IYnCardResponse>(
      "/yes-no-cards/suggestions",
      data,
      {
        headers: { "Content-Type": "multipart/form-data" },
      },
    );
    return res.data;
  },

  deleteCard: async (id: string) => {
    const res = await api.delete<IYnDeleteCardResponse>(`/yes-no-cards/${id}`);
    return res.data;
  },

  editCard: async (id: string, data: FormData) => {
    const res = await api.patch<IYnCardResponse>(`/yes-no-cards/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  updateCardStatus: async (id: number, status: IYnCardStatus) => {
    const res = await api.patch<IYnCardResponse>(`/yes-no-cards/${id}/status`, {
      status,
    });
    return res.data;
  },
};
