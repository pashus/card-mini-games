CREATE TYPE "CardStatus" AS ENUM ('PENDING', 'PUBLISHED', 'REJECTED');

ALTER TABLE "yes_no_cards"
ADD COLUMN "status" "CardStatus" NOT NULL DEFAULT 'PUBLISHED';

CREATE INDEX "yes_no_cards_status_createdAt_idx"
ON "yes_no_cards"("status", "createdAt");
