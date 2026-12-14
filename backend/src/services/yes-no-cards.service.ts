import prisma from "../prisma";
import type { TYnCardStatus } from "../types";
import { mapCard } from "../utils";

export async function createCardService(
  title: string,
  cardColor: string,
  question: string,
  answer: string,
  image: string,
  categories: number[],
  status: TYnCardStatus = "PUBLISHED",
) {
  const card = await prisma.yes_no_cards.create({
    data: {
      title,
      cardColor,
      question,
      answer,
      image,
      status,
      categories: {
        create: categories.map((categoryId: number) => ({
          category: {
            connect: {
              id: categoryId,
            },
          },
        })),
      },
    },
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
  });

  // возможно мапы нужно делать в контроллере, а не в сервисе
  return mapCard(card);
}

export async function getCardService(id: number) {
  const card = await prisma.yes_no_cards.findFirst({
    where: { id, status: "PUBLISHED" },
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
  });

  // иначе выводит просто {categories: []}, даже если карточки с таким id нет
  if (!card) {
    return null;
  }
  return mapCard(card);
}

export async function getCardsService(
  page: number,
  limit: number,
  idSort: "asc" | "desc",
  nameSort: "asc" | "desc" | undefined = undefined,
) {
  const cards = await prisma.yes_no_cards.findMany({
    where: { status: "PUBLISHED" },
    skip: (page - 1) * limit,
    take: limit,
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
    orderBy: [{ title: nameSort }, { id: idSort }],
  });

  const total = await prisma.yes_no_cards.count({
    where: { status: "PUBLISHED" },
  });
  const mappedCards = await Promise.all(cards.map((card) => mapCard(card)));

  return {
    cards: mappedCards,
    total,
  };
}

export async function getCardSuggestionsService(
  status: TYnCardStatus = "PENDING",
  page = 1,
  limit = 12,
  idSort: "asc" | "desc" = "desc",
  nameSort: "asc" | "desc" | undefined = undefined,
) {
  const cards = await prisma.yes_no_cards.findMany({
    where: { status },
    skip: (page - 1) * limit,
    take: limit,
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
    orderBy: [{ title: nameSort }, { id: idSort }],
  });

  const total = await prisma.yes_no_cards.count({ where: { status } });
  const mappedCards = await Promise.all(cards.map((card) => mapCard(card)));

  return {
    cards: mappedCards,
    total,
  };
}

export async function updateCardStatusService(
  id: number,
  status: Exclude<TYnCardStatus, "PENDING">,
) {
  const result = await prisma.yes_no_cards.updateMany({
    where: { id, status: "PENDING" },
    data: { status },
  });

  if (result.count === 0) {
    return null;
  }

  const card = await prisma.yes_no_cards.findUnique({
    where: { id },
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
  });

  if (!card) {
    return null;
  }

  return mapCard(card);
}

export async function updateCardService(
  id: number,
  data: {
    title: string;
    cardColor: string;
    question: string;
    answer: string;
    image: string;
    categories: number[];
  },
) {
  const card = await prisma.yes_no_cards.update({
    where: { id },
    data: {
      title: data.title,
      cardColor: data.cardColor,
      question: data.question,
      answer: data.answer,
      image: data.image,
      categories: {
        deleteMany: {},
        create: data.categories.map((categoryId) => ({
          category: {
            connect: { id: categoryId },
          },
        })),
      },
    },
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
  });

  return mapCard(card);
}

export async function deleteCardService(id: number) {
  const card = await prisma.yes_no_cards.delete({
    where: { id },
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
  });

  return mapCard(card);
}
