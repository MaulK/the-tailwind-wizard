import { EmbedBuilder } from 'discord.js';
import { colorNames } from '../utils/colorHarmony.js';
import { calculateContrastRatio, checkWcagCompliance } from '../utils/colorHarmony.js';

/**
 * Discord Embed Formatter Service
 * Creates beautiful Discord embeds for color palette display
 */
class EmbedFormatter {
    /**
     * Create a color palette embed
     * @param {Object} data - Palette data
     * @param {string} data.hex - Base hex color
     * @param {string} data.colorName - Name of the base color
     * @param {Array<Object>} data.colors - Array of color objects
     * @param {string} data.harmony - Harmony type used
     * @param {string} data.tailwindConfig - Tailwind CSS config string
     * @returns {EmbedBuilder} Discord embed
     */
    createPaletteEmbed({ hex, colorName, colors, harmony, tailwindConfig }) {
        const embed = new EmbedBuilder()
            .setTitle('🎨 Color Palette Generator')
            .setColor(parseInt(hex.replace(/^#/, ''), 16))
            .setDescription(`Generated a **${harmony}** palette based on **${hex}** (${colorName})`)
            .addFields(
                this._createColorFields(colors),
                this._createTailwindField(tailwindConfig),
                this._createAccessibilityField(colors)
            )
            .setFooter({ text: 'Use /help for more commands' })
            .setTimestamp();

        return embed;
    }

    /**
     * Create color display fields for the embed
     * @param {Array<Object>} colors - Array of color objects
     * @returns {Array<Object>} Discord embed fields
     * @private
     */
    _createColorFields(colors) {
        const fields = [];
        const colorList = colors.map((color, index) => {
            const name = colorNames[index] || `Color ${index + 1}`;
            const hex = color.hex?.value || color;
            const rgb = color.rgb ? `rgb(${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b})` : '';
            const colorBlock = this._createColorBlock(hex);
            return `${colorBlock} **${name}**\n${hex}\n${rgb}`;
        }).join('\n\n');

        fields.push({
            name: '🌈 Color Palette',
            value: colorList,
            inline: false
        });

        return fields;
    }

    /**
     * Create a visual color block for Discord embed
     * @param {string} hex - Hex color code
     * @returns {string} Color block string
     * @private
     */
    _createColorBlock(hex) {
        // Discord doesn't support actual color rendering in embeds,
        // so we use a visual representation
        const intensity = this._getColorIntensity(hex);
        const blocks = '████████';
        return `[\`${blocks}\`](${hex})`;
    }

    /**
     * Get color intensity for visual representation
     * @param {string} hex - Hex color code
     * @returns {string} Intensity indicator
     * @private
     */
    _getColorIntensity(hex) {
        const cleanHex = hex.replace(/^#/, '');
        const r = parseInt(cleanHex.substring(0, 2), 16);
        const g = parseInt(cleanHex.substring(2, 4), 16);
        const b = parseInt(cleanHex.substring(4, 6), 16);
        const brightness = (r * 299 + g * 587 + b * 114) / 1000;
        return brightness > 128 ? 'light' : 'dark';
    }

    /**
     * Create Tailwind CSS configuration field
     * @param {string} config - Tailwind config string
     * @returns {Object} Discord embed field
     * @private
     */
    _createTailwindField(config) {
        // Truncate config if too long (Discord embed field limit is 1024 characters)
        const truncatedConfig = config.length > 1000
            ? config.substring(0, 1000) + '\n... (truncated)'
            : config;

        return {
            name: '📋 Tailwind CSS Configuration',
            value: `\`\`\`javascript\n${truncatedConfig}\n\`\`\``,
            inline: false
        };
    }

    /**
     * Create accessibility information field
     * @param {Array<Object>} colors - Array of color objects
     * @returns {Object} Discord embed field
     * @private
     */
    _createAccessibilityField(colors) {
        if (colors.length < 2) {
            return {
                name: '♿ Accessibility',
                value: 'Need at least 2 colors to check contrast',
                inline: false
            };
        }

        const primary = colors[0].hex?.value || colors[0];
        const secondary = colors[1].hex?.value || colors[1];
        const ratio = calculateContrastRatio(primary, secondary);
        const compliance = checkWcagCompliance(ratio);

        const complianceStatus = compliance.aaNormal
            ? '✅ AA Compliant'
            : compliance.aaLarge
                ? '⚠️ AA Large Text Only'
                : '❌ Not AA Compliant';

        return {
            name: '♿ Accessibility',
            value: `Contrast Ratio: **${compliance.ratio}:1**\n${complianceStatus}`,
            inline: false
        };
    }

    /**
     * Create an error embed
     * @param {string} message - Error message
     * @returns {EmbedBuilder} Discord embed
     */
    createErrorEmbed(message) {
        return new EmbedBuilder()
            .setTitle('❌ Error')
            .setColor(0xEF4444)
            .setDescription(message)
            .setFooter({ text: 'Use /help for assistance' });
    }

    /**
     * Create a help embed
     * @returns {EmbedBuilder} Discord embed
     */
    createHelpEmbed() {
        return new EmbedBuilder()
            .setTitle('🧙‍♂️ The Tailwind Wizard - Help')
            .setColor(0x3B82F6)
            .setDescription('Generate beautiful color palettes and get Tailwind CSS configurations instantly!')
            .addFields(
                {
                    name: '📌 Commands',
                    value: [
                        '`/palette [hex]` - Generate complementary palette',
                        '`/complementary [hex]` - Get complementary colors',
                        '`/analogous [hex]` - Get analogous colors',
                        '`/triadic [hex]` - Get triadic colors',
                        '`/split-complementary [hex]` - Get split-complementary colors',
                        '`/random` - Generate random palette',
                        '`/contrast [hex1] [hex2]` - Check color contrast'
                    ].join('\n')
                },
                {
                    name: '💡 Tips',
                    value: [
                        'Use hex codes like `#3B82F6` or `3B82F6`',
                        'Copy the Tailwind config directly to your project',
                        'Check accessibility with the contrast checker'
                    ].join('\n')
                },
                {
                    name: '🎨 Color Harmonies',
                    value: [
                        '**Complementary** - Opposite colors on the wheel',
                        '**Analogous** - Adjacent colors on the wheel',
                        '**Triadic** - Three evenly spaced colors',
                        '**Split-Complementary** - Base + two adjacent to complement'
                    ].join('\n')
                }
            )
            .setFooter({ text: 'Made with ❤️ for developers' });
    }

    /**
     * Create a contrast checker embed
     * @param {string} hex1 - First hex color
     * @param {string} hex2 - Second hex color
     * @param {number} ratio - Contrast ratio
     * @param {Object} compliance - WCAG compliance object
     * @returns {EmbedBuilder} Discord embed
     */
    createContrastEmbed(hex1, hex2, ratio, compliance) {
        return new EmbedBuilder()
            .setTitle('♿ Color Contrast Checker')
            .setColor(parseInt(hex1.replace(/^#/, ''), 16))
            .setDescription(`Checking contrast between **${hex1}** and **${hex2}**`)
            .addFields(
                {
                    name: '📊 Contrast Ratio',
                    value: `**${compliance.ratio}:1**`,
                    inline: true
                },
                {
                    name: '✅ WCAG AA',
                    value: compliance.aaNormal ? '✅ Pass (Normal)' : compliance.aaLarge ? '⚠️ Pass (Large)' : '❌ Fail',
                    inline: true
                },
                {
                    name: '🌟 WCAG AAA',
                    value: compliance.aaaNormal ? '✅ Pass (Normal)' : compliance.aaaLarge ? '⚠️ Pass (Large)' : '❌ Fail',
                    inline: true
                }
            )
            .setFooter({ text: 'Use /contrast to check more colors' });
    }

    /**
     * Create a random palette embed
     * @param {Array<Object>} colors - Array of color objects
     * @param {string} tailwindConfig - Tailwind config string
     * @returns {EmbedBuilder} Discord embed
     */
    createRandomPaletteEmbed(colors, tailwindConfig) {
        const primaryColor = colors[0]?.hex?.value || colors[0];

        return new EmbedBuilder()
            .setTitle('🎲 Random Color Palette')
            .setColor(parseInt(primaryColor.replace(/^#/, ''), 16))
            .setDescription('Here\'s a randomly generated color palette for your inspiration!')
            .addFields(
                this._createColorFields(colors),
                this._createTailwindField(tailwindConfig)
            )
            .setFooter({ text: 'Use /random for another palette' })
            .setTimestamp();
    }
}

// Export singleton instance
export const embedFormatter = new EmbedFormatter();
export default EmbedFormatter;
