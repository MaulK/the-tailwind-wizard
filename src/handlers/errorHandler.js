import { Events } from 'discord.js';

/**
 * Set up error handling for the Discord bot
 * @param {Client} client - Discord client instance
 */
export function setupErrorHandlers(client) {
    // Handle interaction errors
    client.on(Events.InteractionCreate, async interaction => {
        if (!interaction.isChatInputCommand()) return;

        const command = interaction.client.commands.get(interaction.commandName);

        if (!command) {
            console.error(`No command matching ${interaction.commandName} was found.`);
            return;
        }

        try {
            await command.execute(interaction);
        } catch (error) {
            console.error(`Error executing ${interaction.commandName}:`, error);

            const errorMessage = {
                content: 'There was an error while executing this command!',
                ephemeral: true
            };

            // If the interaction was already deferred, edit the reply
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    });

    // Handle process errors
    process.on('unhandledRejection', error => {
        console.error('Unhandled promise rejection:', error);
    });

    process.on('uncaughtException', error => {
        console.error('Uncaught exception:', error);
    });

    // Handle client errors
    client.on(Events.Error, error => {
        console.error('Discord client error:', error);
    });

    // Handle rate limit errors
    client.on(Events.RateLimit, info => {
        console.log(`Rate limit hit: ${info.timeout}ms delay on ${info.method} ${info.path}`);
    });
}
