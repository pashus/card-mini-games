import type { IYnCardStatus } from "@/types";

export const likeLabels = [
  { value: "yes", label: "Да", score: 100 },
  { value: "no", label: "Нет", score: 50 },
  { value: "meh", label: "Не очень", score: 0 },
];

export const difficultyLabels = [
  { value: "low", label: "Легко", score: 3 },
  { value: "medium", label: "Средне", score: 6 },
  { value: "hard", label: "Сложно", score: 10 },
];

export const statusOptions: { value: IYnCardStatus; label: string }[] = [
  { value: "PUBLISHED", label: "Опубликованы" },
  { value: "PENDING", label: "Ожидают модерацию" },
  { value: "REJECTED", label: "Отклонены" },
];

export const PUB_CARDS_LIMIT_BASE = 20;
export const ADMIN_CARDS_LIMIT_BASE = 32;
export const PAGE_BASE = 1;
export const ID_SORT_BASE = "asc";
export const NAME_SORT_BASE = null;
