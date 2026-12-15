-- CreateEnum
CREATE TYPE "TaskStatus" AS ENUM ('TODO', 'COMPLETED', 'OVERDUE');

-- AlterTable
ALTER TABLE "task"
ADD COLUMN "taskStatus" "TaskStatus" NOT NULL DEFAULT 'TODO';

-- Preserve the state of existing tasks while moving away from the boolean flag.
UPDATE "task"
SET "taskStatus" = CASE
  WHEN "completed" = true THEN 'COMPLETED'::"TaskStatus"
  WHEN "deadline" < CURRENT_TIMESTAMP THEN 'OVERDUE'::"TaskStatus"
  ELSE 'TODO'::"TaskStatus"
END;

-- AlterTable
ALTER TABLE "task" DROP COLUMN "completed";
