import { SlashCommandBuilder } from 'discord.js';
import { validateHex } from '../utils/hexValidator.js';
import { calculateContrastRatio, checkWcagCompliance } from '../utils/colorHarmony.js';
import { embedFormatter } from '../services/embedFormatter.js';

/**
 * /contrast command - Check color contrast ratio and WCAG compliance
 */
export const data = new SlashCommandBuilder()
    .setName('contrast')
    .setDescription('Check the contrast ratio and WCAG compliance between two colors')
    .addStringOption(option =>
        option
            .setName('hex1')
            .setDescription('The first hex color code (e.g., #3B82F6 or 3B82F6)')
            .setRequired(true)
    )
    .addStringOption(option =>
        option
            .setName('hex2')
            .setDescription('The second hex color code (e.g., #FFFFFF or FFFFFF)')
            .setRequired(true)
    );

/**
 * Execute the contrast command
 * @param {Interaction} interaction - Discord interaction
 */
export async function execute(interaction) {
    await interaction.deferReply();

    try {
        // Get and validate hex inputs
        const hex1Input = interaction.options.getString('hex1');
        const hex2Input = interaction.options.getString('hex2');

        const hex1 = validateHex(hex1Input);
        const hex2 = validateHex(hex2Input);

        // Calculate contrast ratio
        const ratio = calculateContrastRatio(hex1, hex2);
        const compliance = checkWcagCompliance(ratio);

        // Create and send embed
        const embed = embedFormatter.createContrastEmbed(hex1, hex2, ratio, compliance);

        await interaction.editReply({ embeds: [embed] });
    } catch (error) {
        console.error('Contrast command error:', error);
        const errorEmbed = embedFormatter.createErrorEmbed(
            error.message || 'An error occurred while checking contrast. Please try again.'
        );
        await interaction.editReply({ embeds: [errorEmbed] });
    }
}
