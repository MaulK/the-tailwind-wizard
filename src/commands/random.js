import { SlashCommandBuilder } from 'discord.js';
import { colorApi } from '../services/colorApi.js';
import { tailwindBuilder } from '../services/tailwindBuilder.js';
import { embedFormatter } from '../services/embedFormatter.js';
import { generateRandomHex } from '../utils/colorHarmony.js';

/**
 * /random command - Generate a random color palette
 */
export const data = new SlashCommandBuilder()
    .setName('random')
    .setDescription('Generate a random color palette for inspiration');

/**
 * Execute the random command
 * @param {Interaction} interaction - Discord interaction
 */
export async function execute(interaction) {
    await interaction.deferReply();

    try {
        // Generate a random hex color
        const hex = generateRandomHex();

        // Fetch color scheme using complementary mode for variety
        const scheme = await colorApi.getColorScheme(hex, 'complementary', 6);
        const colors = scheme.colors;

        // Build Tailwind CSS configuration
        const tailwindConfig = tailwindBuilder.buildConfig(colors);

        // Create and send embed
        const embed = embedFormatter.createRandomPaletteEmbed(colors, tailwindConfig);

        await interaction.editReply({ embeds: [embed] });
    } catch (error) {
        console.error('Random command error:', error);
        const errorEmbed = embedFormatter.createErrorEmbed(
            error.message || 'An error occurred while generating the random palette. Please try again.'
        );
        await interaction.editReply({ embeds: [errorEmbed] });
    }
}
