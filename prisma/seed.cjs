/* Seed example banknotes */
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.banknote.createMany({
    data: [
      {
        title: "Falkland Islands £5 (1975) P-9b — PMG 67 EPQ",
        country: "Falkland Islands",
        year: 1975,
        denomination: "5 Pounds",
        currency: "GBP",
        pick: "P-9b",
        signatures: "",
        printer: "",
        gradeAgency: "PMG",
        gradeValue: 67,
        gradeMod: "EPQ",
        certNo: "PMG-XXXXXXX",
        serial: "C/12 345678",
        prefix: "C/12",
        condition: "Superb Gem Unc",
        provenance: "Private collection",
        askPrice: 74500,
        images: "https://placehold.co/600x380?text=P-9b+Front,https://placehold.co/600x380?text=P-9b+Back,https://placehold.co/600x200?text=PMG+Label",
        status: "listed"
      },
      {
        title: "Canada $100 (1937) BC-27b — Gordon–Towers — Consecutive Pair — PMG 64 EPQ",
        country: "Canada",
        year: 1937,
        denomination: "100 Dollars",
        currency: "CAD",
        pick: "Pick 64b",
        charlton: "BC-27b",
        signatures: "Gordon–Towers",
        printer: "CBNC",
        gradeAgency: "PMG",
        gradeValue: 64,
        gradeMod: "EPQ",
        certNo: "PMG-AAAAAAA & PMG-BBBBBBB",
        serial: "B/J 1234567 & B/J 1234568",
        prefix: "B/J",
        condition: "Choice Unc",
        provenance: "Private collection",
        askPrice: 129000,
        images: "https://placehold.co/600x380?text=BC-27b+Pair+Front,https://placehold.co/600x380?text=BC-27b+Pair+Back,https://placehold.co/600x200?text=PMG+Labels",
        status: "listed"
      }
    ]
  });
}

main().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
