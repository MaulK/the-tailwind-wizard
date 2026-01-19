import 'dotenv/config';
import { loadCommands, registerCommands } from '../handlers/commandHandler.js';

/**
 * Deploy slash commands to Discord
 * Run with: npm run deploy-commands
 */

async function deployCommands() {
    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.DISCORD_CLIENT_ID;
    const guildId = process.env.DISCORD_GUILD_ID;

    if (!token || !clientId) {
        console.error('❌ Missing DISCORD_TOKEN or DISCORD_CLIENT_ID in environment variables');
        process.exit(1);
    }

    try {
        console.log('🔄 Loading commands...');
        const commands = await loadCommands();

        console.log('🚀 Registering commands with Discord...');
        await registerCommands(token, clientId, guildId, commands);

        console.log('✅ Commands deployed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error deploying commands:', error);
        process.exit(1);
    }
}

deployCommands();
