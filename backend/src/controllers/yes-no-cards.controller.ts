import {
  CARD_MODERATION_STATUSES,
  CARD_STATUSES,
  CODE_ERROR,
} from "../constants";
import {
  createCardService,
  deleteCardService,
  getCardSuggestionsService,
  getCardService,
  getCardsService,
  updateCardStatusService,
  updateCardService,
} from "../services";
import type { IYnCard, TYnCardModerationStatus, TYnCardStatus } from "../types";
import { failure, success } from "../utils";

export async function createCard(req: any, res: any) {
  try {
    const { title, cardColor, question, answer } = req.body;
    const categories = JSON.parse(req.body.categories);
    const image = `/uploads/${req.file.filename}`;
    // const image = req.file ? `/uploads/${req.file.filename}` : req.body.image;

    const card: IYnCard = await createCardService(
      title,
      cardColor,
      question,
      answer,
      image,
      categories,
    );

    return res.status(201).json(success<IYnCard>(card));
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(failure(500, CODE_ERROR[500], "Ошибка сервера"));
  }
}

export async function suggestCard(req: any, res: any) {
  try {
    const { title, cardColor, question, answer } = req.body;
    const categories = JSON.parse(req.body.categories);
    const image = `/uploads/${req.file.filename}`;
    const card: IYnCard = await createCardService(
      title,
      cardColor,
      question,
      answer,
      image,
      categories,
      "PENDING",
    );

    return res.status(201).json(success<IYnCard>(card));
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(failure(500, CODE_ERROR[500], "Ошибка сервера"));
  }
}

export async function getCardSuggestions(req: any, res: any) {
  const status: TYnCardStatus = req.query.status ?? "PENDING";
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 12);
  const idSort = req.query.idSort ?? "desc";
  const nameSort = req.query.nameSort ?? undefined;

  if (!CARD_STATUSES[status]) {
    return res
      .status(400)
      .json(failure(400, CODE_ERROR[400], "Некорректный статус карточки"));
  }

  try {
    const { cards, total }: { cards: IYnCard[]; total: number } =
      await getCardSuggestionsService(
        status,
        page,
        limit,
        idSort,
        nameSort,
      );
    const totalPages = Math.ceil(total / limit);

    return res.status(200).json(
      success<IYnCard[]>(cards, {
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1,
        },
      }),
    );
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(failure(500, CODE_ERROR[500], "Ошибка сервера"));
  }
}

export async function updateCardStatus(req: any, res: any) {
  const id = Number(req.params.id);
  const status: TYnCardModerationStatus = req.body.status;

  if (!CARD_MODERATION_STATUSES[status]) {
    return res
      .status(400)
      .json(
        failure(
          400,
          CODE_ERROR[400],
          "Статус должен быть PUBLISHED или REJECTED",
        ),
      );
  }

  try {
    const card = await updateCardStatusService(id, status);

    if (!card) {
      return res
        .status(404)
        .json(
          failure(
            404,
            CODE_ERROR[404],
            "Карточка не найдена или уже обработана",
          ),
        );
    }

    return res.status(200).json(success<IYnCard>(card));
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(failure(500, CODE_ERROR[500], "Ошибка сервера"));
  }
}

export async function getCard(req: any, res: any) {
  try {
    const card: IYnCard = await getCardService(Number(req.params.id));
    if (!card) {
      return res
        .status(404)
        .json(
          failure(404, CODE_ERROR[404], "Карточка по такому id не найдена"),
        );
    }

    return res.status(200).json(success<IYnCard>(card));
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(failure(500, CODE_ERROR[500], "Ошибка сервера"));
  }
}

export async function getCards(req: any, res: any) {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 12);
  const idSort = req.query.idSort ?? "desc";
  const nameSort = req.query.nameSort ?? undefined;

  try {
    const { cards, total }: { cards: IYnCard[]; total: number } =
      await getCardsService(page, limit, idSort, nameSort);
    const totalPages = Math.ceil(total / limit);

    return res.status(200).json(
      success<IYnCard[]>(cards, {
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1,
        },
      }),
    );
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(failure(500, CODE_ERROR[500], "Ошибка сервера"));
  }
}

export async function updateCard(req: any, res: any) {
  try {
    const id = Number(req.params.id);
    const { title, cardColor, question, answer } = req.body;
    const categories = JSON.parse(req.body.categories);
    const image = req.file ? `/uploads/${req.file.filename}` : req.body.image;

    const card: IYnCard = await updateCardService(id, {
      title,
      cardColor,
      question,
      answer,
      image,
      categories,
    });

    return res.status(200).json(success<IYnCard>(card));
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(failure(500, CODE_ERROR[500], "Ошибка сервера"));
  }
}

export async function deleteCard(req: any, res: any) {
  try {
    const card: IYnCard = await deleteCardService(Number(req.params.id));

    return res.status(200).json(success<IYnCard>(card));
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(failure(500, CODE_ERROR[500], "Ошибка сервера"));
  }
}
