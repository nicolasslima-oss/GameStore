// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const initialGames = [
  { title: "Cyberpunk 2077", genre: "RPG", platform: "PC", price: 199.99, releaseYear: 2020, imageUrl: "https://via.placeholder.com/300x450/333333/FFFFFF?text=Cyberpunk+2077" },
  { title: "Elden Ring", genre: "Ação/RPG", platform: "PS5", price: 249.90, releaseYear: 2022, imageUrl: "https://via.placeholder.com/300x450/444444/FFFFFF?text=Elden+Ring" },
  { title: "The Witcher 3", genre: "RPG", platform: "Switch", price: 99.50, releaseYear: 2015, imageUrl: "https://via.placeholder.com/300x450/555555/FFFFFF?text=The+Witcher+3" },
  { title: "God of War Ragnarök", genre: "Ação/Aventura", platform: "PS5", price: 299.90, releaseYear: 2022, imageUrl: "https://via.placeholder.com/300x450/666666/FFFFFF?text=God+of+War+Ragnarok" },
  { title: "Red Dead Redemption 2", genre: "Ação/Aventura", platform: "Xbox", price: 175.00, releaseYear: 2018, imageUrl: "https://via.placeholder.com/300x450/777777/FFFFFF?text=RDR+2" },
  { title: "Hades", genre: "Roguelite", platform: "PC", price: 47.99, releaseYear: 2020, imageUrl: "https://via.placeholder.com/300x450/888888/FFFFFF?text=Hades" },
  { title: "Hogwarts Legacy", genre: "RPG", platform: "PC", price: 289.00, releaseYear: 2023, imageUrl: "https://via.placeholder.com/300x450/999999/FFFFFF?text=Hogwarts+Legacy" },
  { title: "FIFA 24", genre: "Esporte", platform: "PS5", price: 349.00, releaseYear: 2023, imageUrl: "https://via.placeholder.com/300x450/AAAAAA/FFFFFF?text=FIFA+24" },
  { title: "Baldur's Gate 3", genre: "RPG", platform: "PC", price: 199.90, releaseYear: 2023, imageUrl: "https://via.placeholder.com/300x450/BBBBBB/FFFFFF?text=Baldurs+Gate+3" },
  { title: "Animal Crossing", genre: "Simulação", platform: "Switch", price: 299.00, releaseYear: 2020, imageUrl: "https://via.placeholder.com/300x450/CCCCCC/FFFFFF?text=Animal+Crossing" },
];

async function main() {
  console.log('Iniciando o seeding...');
  await prisma.game.deleteMany({}); // Limpa dados antigos

  for (const gameData of initialGames) {
    await prisma.game.create({
      data: {
        ...gameData,
      },
    });
  }
  console.log(`Seeding concluído! ${initialGames.length} jogos adicionados.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.disconnect;
  });