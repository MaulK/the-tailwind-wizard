import { SlashCommandBuilder } from 'discord.js';
import { validateHex } from '../utils/hexValidator.js';
import { colorApi } from '../services/colorApi.js';
import { tailwindBuilder } from '../services/tailwindBuilder.js';
import { embedFormatter } from '../services/embedFormatter.js';

/**
 * /palette command - Generate complementary color palette
 */
export const data = new SlashCommandBuilder()
    .setName('palette')
    .setDescription('Generate a complementary color palette from a hex color')
    .addStringOption(option =>
        option
            .setName('hex')
            .setDescription('The hex color code (e.g., #3B82F6 or 3B82F6)')
            .setRequired(true)
    );

/**
 * Execute the palette command
 * @param {Interaction} interaction - Discord interaction
 */
export async function execute(interaction) {
    await interaction.deferReply();

    try {
        // Get and validate hex input
        const hexInput = interaction.options.getString('hex');
        const hex = validateHex(hexInput);

        // Fetch color info for the base color
        const colorInfo = await colorApi.getColorInfo(hex);
        const colorName = colorInfo.name?.value || 'Unknown Color';

        // Fetch color scheme
        const scheme = await colorApi.getColorScheme(hex, 'complementary', 6);
        const colors = scheme.colors;

        // Build Tailwind CSS configuration
        const tailwindConfig = tailwindBuilder.buildConfig(colors);

        // Create and send embed
        const embed = embedFormatter.createPaletteEmbed({
            hex,
            colorName,
            colors,
            harmony: 'Complementary',
            tailwindConfig
        });

        await interaction.editReply({ embeds: [embed] });
    } catch (error) {
        console.error('Palette command error:', error);
        const errorEmbed = embedFormatter.createErrorEmbed(
            error.message || 'An error occurred while generating the palette. Please try again.'
        );
        await interaction.editReply({ embeds: [errorEmbed] });
    }
}
