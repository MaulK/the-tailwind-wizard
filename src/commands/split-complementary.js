import { SlashCommandBuilder } from 'discord.js';
import { validateHex } from '../utils/hexValidator.js';
import { colorApi } from '../services/colorApi.js';
import { tailwindBuilder } from '../services/tailwindBuilder.js';
import { embedFormatter } from '../services/embedFormatter.js';

/**
 * /split-complementary command - Get split-complementary colors
 */
export const data = new SlashCommandBuilder()
    .setName('split-complementary')
    .setDescription('Get split-complementary colors from a hex color')
    .addStringOption(option =>
        option
            .setName('hex')
            .setDescription('The hex color code (e.g., #3B82F6 or 3B82F6)')
            .setRequired(true)
    );

/**
 * Execute the split-complementary command
 * @param {Interaction} interaction - Discord interaction
 */
export async function execute(interaction) {
    await interaction.deferReply();

    try {
        const hexInput = interaction.options.getString('hex');
        const hex = validateHex(hexInput);

        const colorInfo = await colorApi.getColorInfo(hex);
        const colorName = colorInfo.name?.value || 'Unknown Color';

        const scheme = await colorApi.getColorScheme(hex, 'split-complementary', 6);
        const colors = scheme.colors;

        const tailwindConfig = tailwindBuilder.buildConfig(colors);

        const embed = embedFormatter.createPaletteEmbed({
            hex,
            colorName,
            colors,
            harmony: 'Split-Complementary',
            tailwindConfig
        });

        await interaction.editReply({ embeds: [embed] });
    } catch (error) {
        console.error('Split-complementary command error:', error);
        const errorEmbed = embedFormatter.createErrorEmbed(
            error.message || 'An error occurred. Please try again.'
        );
        await interaction.editReply({ embeds: [errorEmbed] });
    }
}
