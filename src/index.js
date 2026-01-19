import 'dotenv/config';
import { Client, Collection, GatewayIntentBits, Partials, Events, ActivityType } from 'discord.js';
import { loadCommands, registerCommands } from './handlers/commandHandler.js';
import { setupErrorHandlers } from './handlers/errorHandler.js';

/**
 * UI Design Assistant Discord Bot
 * Generates color palettes and Tailwind CSS configurations
 */

// Create Discord client with necessary intents
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
    ],
    partials: [
        Partials.Channel,
        Partials.Message,
    ],
});

// Initialize commands collection
client.commands = new Collection();

/**
 * Bot ready event
 */
client.once(Events.ClientReady, async () => {
    console.log(`🎨 The Tailwind Wizard is online!`);
    console.log(`👤 Logged in as ${client.user.tag}`);
    console.log(`📊 Serving ${client.guilds.cache.size} guilds`);

    // Set bot activity
    client.user.setActivity('/palette #3B82F6', { type: ActivityType.Watching });
});

/**
 * Load commands on startup
 */
async function initializeBot() {
    try {
        // Load all commands
        const commands = await loadCommands();
        client.commands = commands;

        // Register slash commands
        const token = process.env.DISCORD_TOKEN;
        const clientId = process.env.DISCORD_CLIENT_ID;
        const guildId = process.env.DISCORD_GUILD_ID;

        if (!token || !clientId) {
            throw new Error('Missing DISCORD_TOKEN or DISCORD_CLIENT_ID in environment variables');
        }

        await registerCommands(token, clientId, guildId, commands);

        // Set up error handlers
        setupErrorHandlers(client);

        // Login to Discord
        await client.login(token);
    } catch (error) {
        console.error('❌ Failed to initialize bot:', error);
        process.exit(1);
    }
}

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\n👋 Shutting down gracefully...');
    client.destroy();
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\n👋 Shutting down gracefully...');
    client.destroy();
    process.exit(0);
});

// Initialize the bot
initializeBot();
