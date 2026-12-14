import { useCards } from "@/hooks";
import type { IYnCard } from "@/types";
import { useSearchParams } from "react-router-dom";
import { HiOutlineLightBulb } from "react-icons/hi";
import { YnSkeletonGrid } from "./yn-skeleton";
import { YnRulesModal } from "./yn-rules-modal";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../ui/pagination";
import { TextArrow } from "../text-arrow";
import { useEffect } from "react";
import { YnCard } from "./yn-card";
import { PAGE_BASE, PUB_CARDS_LIMIT_BASE } from "@/constants";
import { cn } from "@/lib/utils";

export function Yn() {
  const [searchParams, setSearchParams] = useSearchParams();

  const limit = Number(searchParams.get("limit")) || PUB_CARDS_LIMIT_BASE;
  const page = Number(searchParams.get("page")) || PAGE_BASE;
  const idSort = "desc";

  const { data: cards, isLoading, isError } = useCards({ page, limit, idSort });

  useEffect(() => {
    window.scrollTo({ behavior: "auto", top: 0 });
  }, [page]);

  const totalPages = cards?.meta.pagination.totalPages || 1;
  const hasNext = cards?.meta.pagination.hasNext || false;
  const hasPrev = cards?.meta.pagination.hasPrev || false;
  const pages: number[] = Array.from({ length: totalPages }, (_, i) => i + 1);

  function setPage(nextPage: number) {
    setSearchParams((prev) => {
      prev.set("page", String(nextPage));
      return prev;
    });
  }

  return (
    <div className="flex flex-1 flex-col">
      <section className="mx-auto flex h-8 w-full max-w-[1550px] items-center justify-start px-6 lg:px-0">
        <TextArrow to="/" text="На главную" where="left" />
      </section>

      {/* <SearchInput
          onChange={handleSearch}
          placeholderText="Найдите нужную данетку"
          className="absolute top-6 right-6 max-w-xl"
        /> */}

      <section className="mx-auto max-w-7xl px-6 pt-7 text-center lg:px-0">
        <div className="flex items-center justify-center gap-2">
          <h1 className="text-center text-4xl font-bold tracking-wider">
            Данетки
          </h1>
          <YnRulesModal />
        </div>
        <p className="mt-4 text-lg opacity-80">
          Задавай вопросы, получай только «ДА» или «НЕТ» и попробуй разгадать
          ситуацию.
        </p>
      </section>

      <div className="flex flex-1 flex-col justify-between">
        <section className="mx-auto mt-16 w-full max-w-7xl">
          <h2 className="mb-6 px-6 text-2xl font-semibold tracking-wider lg:px-0">
            Выберите данетку
          </h2>

          {isLoading && <YnSkeletonGrid />}

          {!isLoading && cards?.data.length === 0 && (
            <p className="px-6 text-center text-lg opacity-70 lg:px-0 lg:text-start">
              Карточек нет
            </p>
          )}

          {isError && (
            <p className="px-6 text-center text-lg opacity-70 lg:px-0 lg:text-start">
              Произошла ошибка при загрузке карточек
            </p>
          )}

          {!isLoading && (cards?.data.length ?? 0) > 0 && (
            <div className="bg-cards-list xs:grid-cols-2 grid grid-cols-1 gap-6 rounded-lg p-6 shadow sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {cards?.data.map((card: IYnCard) => (
                <YnCard key={card.id} card={card} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-8 flex justify-center">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => page > 1 && setPage(page - 1)}
                      className={
                        hasPrev
                          ? "hover:bg-muted cursor-pointer"
                          : "pointer-events-none opacity-50"
                      }
                    />
                  </PaginationItem>
                  {pages.map((pageNum) => (
                    <PaginationItem key={pageNum}>
                      <PaginationLink
                        onClick={() => setPage(pageNum)}
                        isActive={page === pageNum}
                        className={cn(
                          "hover:bg-muted cursor-pointer",
                          page === pageNum && "hover:bg-[#f2ad62]",
                        )}
                      >
                        {pageNum}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext
                      onClick={() => page < totalPages && setPage(page + 1)}
                      className={
                        hasNext
                          ? "hover:bg-muted cursor-pointer"
                          : "pointer-events-none opacity-50"
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </section>

        <section className="mx-auto mt-20 flex max-w-7xl flex-col items-center px-6 text-lg opacity-70 lg:px-0">
          <HiOutlineLightBulb className="text-3xl" />
          <span className="text-center">
            Совет: начинайте с общих вопросов и постепенно сужайте круг - так вы
            быстрее придёте к разгадке
          </span>
        </section>
      </div>
    </div>
  );
}
