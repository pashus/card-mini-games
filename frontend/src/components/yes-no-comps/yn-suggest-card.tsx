import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { TextArrow } from "../text-arrow";
import { YnAdminCreateCardForm } from "./yn-admin-create-card-form";
import { Card, CardContent, CardFooter, CardTitle } from "../ui/card";

export function YnSuggestCard() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [isSubmitted]);

  return (
    <div className="flex flex-1 flex-col">
      <section className="mx-auto flex h-8 w-full max-w-[1550px] items-center justify-start px-6 lg:px-0">
        <TextArrow to="/yes-no-game" text="К данеткам" where="left" />
      </section>

      <section className="mx-auto w-full max-w-3xl px-6 pt-7">
        <h1 className="text-center text-4xl font-bold tracking-wider">
          Предложить данетку
        </h1>
        <p className="mt-4 text-center text-lg opacity-80">
          Опишите ситуацию, вопрос и ответ. Предложение отправится на проверку.
        </p>
      </section>

      <section className="mx-auto mt-7 w-full max-w-xl pb-12">
        <Card className="gap-0 rounded-lg bg-[#fff1e3] shadow">
          {isSubmitted ? (
            <>
              <CardContent className="text-center">
                <CardTitle className="text-lg font-normal">
                  Спасибо! Ваше предложение отправлено.
                </CardTitle>
              </CardContent>
              <CardFooter className="mt-5 justify-center">
                <Button size="lg" className="cursor-pointer text-base">
                  <Link to="/yes-no-game">Вернуться к данеткам</Link>
                </Button>
              </CardFooter>
            </>
          ) : (
            <CardContent>
              <YnAdminCreateCardForm
                mode="suggestion"
                onSuccess={() => setIsSubmitted(true)}
                showSuggestButton
              />
            </CardContent>
          )}
        </Card>
      </section>
    </div>
  );
}
