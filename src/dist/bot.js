"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const voice_1 = require("@discordjs/voice");
const GUILD_ID = process.env.GUILD_ID || '';
const VOICE_CHANNEL_ID = process.env.VOICE_CHANNEL_ID || '';
const client = new discord_js_1.Client({
    intents: [
        discord_js_1.GatewayIntentBits.Guilds,
        discord_js_1.GatewayIntentBits.GuildVoiceStates,
    ],
});
async function connectToVoiceChannel() {
    if (!GUILD_ID || !VOICE_CHANNEL_ID) {
        console.error('ERROR: GUILD_ID and VOICE_CHANNEL_ID must be set in environment variables');
        console.error('Please set these values before running the bot');
        process.exit(1);
    }
    try {
        const guild = client.guilds.cache.get(GUILD_ID);
        if (!guild) {
            console.error(`ERROR: Could not find guild with ID: ${GUILD_ID}`);
            console.error('Make sure the bot is added to the server and the GUILD_ID is correct');
            return;
        }
        const channel = guild.channels.cache.get(VOICE_CHANNEL_ID);
        if (!channel) {
            console.error(`ERROR: Could not find voice channel with ID: ${VOICE_CHANNEL_ID}`);
            console.error('Make sure the VOICE_CHANNEL_ID is correct and the channel exists');
            return;
        }
        if (!channel.isVoiceBased()) {
            console.error(`ERROR: Channel ${VOICE_CHANNEL_ID} is not a voice channel`);
            return;
        }
        console.log(`Joining voice channel: ${channel.name} in guild: ${guild.name}`);
        const connection = (0, voice_1.joinVoiceChannel)({
            channelId: VOICE_CHANNEL_ID,
            guildId: GUILD_ID,
            adapterCreator: guild.voiceAdapterCreator,
            selfDeaf: false,
            selfMute: true,
        });
        connection.on(voice_1.VoiceConnectionStatus.Ready, () => {
            console.log('Successfully connected to voice channel and staying muted!');
        });
        connection.on(voice_1.VoiceConnectionStatus.Disconnected, async () => {
            console.log('Disconnected from voice channel, attempting to reconnect...');
            try {
                await Promise.race([
                    (0, voice_1.entersState)(connection, voice_1.VoiceConnectionStatus.Signalling, 5000),
                    (0, voice_1.entersState)(connection, voice_1.VoiceConnectionStatus.Connecting, 5000),
                ]);
            }
            catch (error) {
                console.error('Failed to reconnect, destroying connection');
                connection.destroy();
                setTimeout(() => {
                    console.log('Retrying connection in 5 seconds...');
                    connectToVoiceChannel();
                }, 5000);
            }
        });
        connection.on('error', (error) => {
            console.error('Voice connection error:', error);
        });
        await (0, voice_1.entersState)(connection, voice_1.VoiceConnectionStatus.Ready, 20000);
    }
    catch (error) {
        console.error('Error connecting to voice channel:', error);
        setTimeout(() => {
            console.log('Retrying connection in 10 seconds...');
            connectToVoiceChannel();
        }, 10000);
    }
}
client.once('ready', async () => {
    console.log(`Bot logged in as ${client.user?.tag}`);
    console.log('Bot is ready to join voice channel');
    await connectToVoiceChannel();
});
client.on('error', (error) => {
    console.error('Discord client error:', error);
});
process.on('unhandledRejection', (error) => {
    console.error('Unhandled promise rejection:', error);
});
console.log('Starting Discord bot...');
client.login(process.env.DISCORD_TOKEN);
