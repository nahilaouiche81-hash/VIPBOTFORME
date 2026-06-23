require('dotenv').config();

const {
    Client,
    Collection,
    GatewayIntentBits
} = require('discord.js');

const fs = require('fs');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.commands = new Collection();

const commandFiles = fs
    .readdirSync('./commands')
    .filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const command = require(`./commands/${file}`);
    if (command.name) {
        client.commands.set(command.name, command);
    }
}

client.once('ready', () => {
    console.log(`${client.user.tag} connecté !`);
});

/* PREFIX COMMAND (?ai) */
client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    const prefixes = ['?ai', '!ai'];
    const usedPrefix = prefixes.find(p => message.content.startsWith(p));

    if (!usedPrefix) return;

    const args = message.content.slice(usedPrefix.length).trim();
    const command = client.commands.get('ai');

    if (command) {
        try {
            await command.execute(message, args);
        } catch (error) {
            console.error(error);
            message.reply('Erreur.');
        }
    }
});

/* SLASH COMMAND (/ai) */
client.on('interactionCreate', async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === 'ai') {
        const message = interaction.options.getString('message');

        const command = client.commands.get('ai');

        if (!command) return;

        try {
            await command.executeSlash(interaction, message);
        } catch (error) {
            console.error(error);
            interaction.reply({ content: 'Erreur IA', ephemeral: true });
        }
    }
});

client.login(process.env.TOKEN);