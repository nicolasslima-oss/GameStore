const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
const PORT = 3000;

app.use(cors());
// Mantendo o aumento do limite para imagens
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Rota de teste
app.get('/', (req, res) => res.send('API MySQL Rodando 🚀'));

// 1. Listar todos os jogos
app.get('/games', async (req, res) => {
  try {
    const games = await prisma.game.findMany({ orderBy: { title: 'asc' } });
    res.json(games);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar jogos no MySQL.' });
  }
});

// 2. Criar jogo
app.post('/games', async (req, res) => {
  const { title, genre, platform, price, releaseYear, imageUrl } = req.body;
  
  if (!title || !platform || !price) {
    return res.status(400).json({ error: 'Campos obrigatórios: Título, Plataforma e Preço.' });
  }
  
  try {
    const newGame = await prisma.game.create({
      data: {
        title,
        genre,
        platform,
        price: parseFloat(price),
        releaseYear: parseInt(releaseYear) || new Date().getFullYear(),
        imageUrl
      }
    });
    res.status(201).json(newGame);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao salvar no banco.' });
  }
});

// 3. Atualizar jogo
app.put('/games/:id', async (req, res) => {
  const { id } = req.params;
  const data = req.body;
  
  // Converte tipos se necessário
  if(data.price) data.price = parseFloat(data.price);
  if(data.releaseYear) data.releaseYear = parseInt(data.releaseYear);

  try {
    const updated = await prisma.game.update({
      where: { id: parseInt(id) },
      data: data
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar.' });
  }
});

// 4. Deletar jogo
app.delete('/games/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.game.delete({ where: { id: parseInt(id) } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar.' });
  }
});

// --- INICIALIZAÇÃO DO SERVIDOR COM VALIDAÇÃO DE PORTA ---

const server = app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});

// Captura erros ao tentar subir o servidor
server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error(`\n❌ ERRO: A porta ${PORT} já está em uso!`);
    console.error(`👉 Dica: Você provavelmente já tem um terminal rodando o servidor.`);
    console.error(`   Feche o outro terminal ou pare o processo anterior com Ctrl + C.\n`);
    process.exit(1); // Encerra o processo com código de erro
  } else {
    console.error('Erro desconhecido ao iniciar servidor:', e);
  }
});