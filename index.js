const { Client, GatewayIntentBits, SlashCommandBuilder, Routes } = require('discord.js');
const { REST } = require('@discordjs/rest');

const TOKEN = 'MTQ5MzA0MzI4OTIzMjc2OTE2NA.GkM2RL.agNefdfNvFpXX-bZuQxQ9AIEfIHfUcSxEI4DS4';
const CLIENT_ID = '1493043289232769164';
const GUILD_ID = '1468449591878877236';

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages]
});

// Registrar comando /limpiar
const commands = [
    new SlashCommandBuilder()
        .setName('limpiar')
        .setDescription('Borra todos los mensajes del canal')
];

const rest = new REST({ version: '10' }).setToken(TOKEN);

(async () => {
    try {
        console.log('Registrando comando...');
        await rest.put(
            Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
            { body: commands }
        );
        console.log('Comando registrado.');
    } catch (error) {
        console.error(error);
    }
})();

// Evento del bot
client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === 'limpiar') {
        const channel = interaction.channel;

        await interaction.reply({ content: 'Limpiando canal...', ephemeral: true });

        try {
            await channel.clone().then(newChannel => {
                channel.delete();
                newChannel.send('Canal limpiado ?');
            });
        } catch (error) {
            console.error(error);
        }
    }
});

client.login(TOKEN);
