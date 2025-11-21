-- CreateTable
CREATE TABLE "Banknote" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "denomination" TEXT NOT NULL,
    "currency" TEXT NOT NULL,
    "pick" TEXT,
    "charlton" TEXT,
    "signatures" TEXT,
    "printer" TEXT,
    "gradeAgency" TEXT NOT NULL,
    "gradeValue" INTEGER NOT NULL,
    "gradeMod" TEXT,
    "certNo" TEXT,
    "serial" TEXT,
    "prefix" TEXT,
    "condition" TEXT,
    "provenance" TEXT,
    "askPrice" INTEGER NOT NULL,
    "images" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Offer" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "banknoteId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Offer_banknoteId_fkey" FOREIGN KEY ("banknoteId") REFERENCES "Banknote" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Order" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "banknoteId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "total" INTEGER NOT NULL,
    "paymentStatus" TEXT NOT NULL,
    "shipping" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
