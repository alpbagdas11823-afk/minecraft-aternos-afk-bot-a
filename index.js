const mineflayer = require('mineflayer');
require('./keep_alive');
const config = require('./config.json');

function createBot() {
  const bot = mineflayer.createBot({
    host: config.ip,
    port: config.port,
    username: config.name
  });

  bot.on('login', () => {
    console.log('Bot connected to server!');
  });

  bot.on('error', (err) => {
    console.error('Bot error:', err);
  });

  bot.on('end', () => {
    console.log('Bot disconnected. Reconnecting in 5 seconds...');
    setTimeout(createBot, 5000); // 5 saniye sonra tekrar bağlan
  });
}

createBot();
