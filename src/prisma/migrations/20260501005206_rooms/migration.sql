-- AlterTable
ALTER TABLE "Students" ALTER COLUMN "ciudad" DROP NOT NULL;

-- CreateTable
CREATE TABLE "Rooms" (
    "id" SERIAL NOT NULL,
    "name" TEXT,
    "cap" INTEGER NOT NULL,

    CONSTRAINT "Rooms_pkey" PRIMARY KEY ("id")
);
