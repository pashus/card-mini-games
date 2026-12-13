import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardTitle } from "../ui/card";
import { HiArrowsUpDown } from "react-icons/hi2";
import { BiLike, BiTimeFive } from "react-icons/bi";
import type { IYnCard } from "@/types";

export function YnCard({ card }: { card: IYnCard }) {
  return (
    <Link key={card.id} to={`/yes-no-game/card/${card.id}`}>
      <Card
        className="relative h-70 gap-2 overflow-hidden rounded-t-xl rounded-b-none border-0 border-none py-0 transition hover:-translate-y-1 hover:shadow-lg"
        style={{ backgroundColor: card.cardColor }}
      >
        <img
          src={card.image}
          alt={card.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/45 to-black/20" />
        <div className="flex flex-1 flex-col justify-end">
          <CardContent className="relative z-10 flex flex-col p-4">
            <CardTitle className="text-center text-xl text-white">
              {card.title}
            </CardTitle>
            <CardDescription className="line-clamp-3 text-white/90">
              {card.question}
            </CardDescription>
            <CardContent className="mt-2 flex justify-between px-0 text-white">
              <div className="flex items-center gap-1 text-sm">
                <BiLike strokeWidth={0.5} />
                {card.liked + "%"}
              </div>
              <div className="flex items-center gap-1 text-sm">
                <BiTimeFive strokeWidth={0.5} />
                {card.duration + " мин."}
              </div>
              <div className="flex items-center gap-1 text-sm">
                <HiArrowsUpDown strokeWidth={0.5} />
                {card.difficulty + "/10"}
              </div>
            </CardContent>
            <div className="scrollbar-hide mt-auto flex flex-row gap-2 overflow-x-auto pt-2 whitespace-nowrap">
              {card.categories.map((category) => (
                <div
                  key={category.id}
                  className="mt-1 flex items-center rounded-xl px-2 py-1 text-center text-sm font-medium shadow-sm select-none"
                  style={{ backgroundColor: category.color }}
                >
                  {category.name}
                </div>
              ))}
            </div>
          </CardContent>
        </div>
      </Card>
    </Link>
  );
}
