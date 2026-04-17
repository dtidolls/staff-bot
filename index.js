require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const ROLE_ID = process.env.STAFFALERT_ROLE_ID;
const TARGET_CHANNEL = process.env.TARGET_CHANNEL_ID;

client.on('clientReady', () => {
  console.log(`Logged in as ${client.user.tag}`);
  console.log(`ROLE_ID: ${ROLE_ID}`);
  console.log(`TARGET_CHANNEL: ${TARGET_CHANNEL}`);
});

client.on('messageCreate', async (message) => {
  if (!message.guild) return;
  if (message.author.bot) return;

  console.log('Message:', message.content);
  console.log('Roles mentioned:', [...message.mentions.roles.keys()]);

  if (!message.mentions.roles.has(ROLE_ID)) {
    console.log('staffalert role was NOT detected in this message.');
    return;
  }

  console.log('MATCHED ROLE!');

  try {
    const channel = await client.channels.fetch(TARGET_CHANNEL);
    if (!channel || !channel.isTextBased()) {
      console.log('Target channel not found or not text-based.');
      return;
    }

    await channel.send(
      `📢 Staff Alert Ping Detected\n` +
      `Channel: <#${message.channel.id}>\n` +
      `User: <@${message.author.id}>\n` +
      `Message: ${message.content}`
    );

    console.log('Message sent to target channel.');
  } catch (err) {
    console.error('Failed to send message:', err);
  }
});

client.login(process.env.DISCORD_TOKEN);