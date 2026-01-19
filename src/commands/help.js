import { SlashCommandBuilder } from 'discord.js';
import { embedFormatter } from '../services/embedFormatter.js';

/**
 * /help command - Display help information
 */
export const data = new SlashCommandBuilder()
    .setName('help')
    .setDescription('Display help information and available commands');

/**
 * Execute the help command
 * @param {Interaction} interaction - Discord interaction
 */
export async function execute(interaction) {
    try {
        const embed = embedFormatter.createHelpEmbed();
        await interaction.reply({ embeds: [embed], ephemeral: false });
    } catch (error) {
        console.error('Help command error:', error);
        await interaction.reply({
            content: 'An error occurred while displaying help. Please try again.',
            ephemeral: true
        });
    }
}
