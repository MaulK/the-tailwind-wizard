import { REST, Routes } from 'discord.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Load all commands from the commands directory
 * @returns {Map<string, Object>} Map of command names to command modules
 */
export async function loadCommands() {
    const commands = new Map();
    const commandsPath = path.join(__dirname, '../commands');
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

    for (const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        const { data, execute } = await import(`file://${filePath}`);
        if ('data' in data && 'execute' in data) {
            commands.set(data.name, { data: data.data, execute: data.execute });
            console.log(`✅ Loaded command: ${data.name}`);
        } else {
            console.log(`⚠️  Command at ${filePath} is missing required "data" or "execute" property.`);
        }
    }

    return commands;
}

/**
 * Register slash commands with Discord
 * @param {string} token - Discord bot token
 * @param {string} clientId - Discord application client ID
 * @param {string} guildId - Optional guild ID for faster command registration during development
 * @param {Map<string, Object>} commands - Map of commands to register
 */
export async function registerCommands(token, clientId, guildId, commands) {
    const commandsArray = Array.from(commands.values()).map(cmd => cmd.data.toJSON());

    const rest = new REST().setToken(token);

    try {
        console.log(`🔄 Started refreshing ${commandsArray.length} application (/) commands.`);

        let data;

        if (guildId) {
            // Register commands for a specific guild (faster for development)
            data = await rest.put(
                Routes.applicationGuildCommands(clientId, guildId),
                { body: commandsArray }
            );
            console.log(`✅ Successfully reloaded ${data.length} guild (/) commands.`);
        } else {
            // Register commands globally (takes up to 1 hour to propagate)
            data = await rest.put(
                Routes.applicationCommands(clientId),
                { body: commandsArray }
            );
            console.log(`✅ Successfully reloaded ${data.length} global application (/) commands.`);
        }
    } catch (error) {
        console.error('❌ Error registering commands:', error);
        throw error;
    }
}
