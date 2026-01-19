import { colorNames } from '../utils/colorHarmony.js';

/**
 * Tailwind CSS Configuration Builder
 * Generates ready-to-use Tailwind config snippets from color palettes
 */
class TailwindBuilder {
    /**
     * Build a Tailwind CSS configuration from color palette
     * @param {Array<Object>} colors - Array of color objects from The Color API
     * @param {Array<string>} customNames - Optional custom color names
     * @returns {string} Tailwind CSS configuration string
     */
    buildConfig(colors, customNames = colorNames) {
        if (!colors || !Array.isArray(colors) || colors.length === 0) {
            throw new Error('Invalid colors array provided');
        }

        const colorEntries = colors.map((color, index) => {
            const name = customNames[index] || colorNames[index] || `color${index + 1}`;
            const hex = color.hex?.value || color;
            return `    ${name}: '${hex}'`;
        });

        return `module.exports = {
  theme: {
    extend: {
      colors: {
${colorEntries.join(',\n')}
      }
    }
  }
}`;
    }

    /**
     * Build a Tailwind CSS configuration with shades
     * @param {string} primaryHex - Primary color hex
     * @param {Array<Object>} otherColors - Other colors in the palette
     * @returns {string} Tailwind CSS configuration with shades
     */
    buildConfigWithShades(primaryHex, otherColors = []) {
        const primary = primaryHex.replace(/^#/, '');
        const shades = this._generateShades(primary);

        let config = `module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
${shades}
        },`;

        // Add other colors
        if (otherColors.length > 0) {
            const otherEntries = otherColors.map((color, index) => {
                const name = colorNames[index + 1] || `color${index + 2}`;
                const hex = color.hex?.value || color;
                return `        ${name}: '${hex}'`;
            });
            config += `\n${otherEntries.join(',\n')}`;
        }

        config += `
      }
    }
  }
}`;

        return config;
    }

    /**
     * Generate color shades (50-950) for a base color
     * @param {string} hex - Base hex color (without #)
     * @returns {string} Formatted shades string
     * @private
     */
    _generateShades(hex) {
        // This is a simplified version. For production, use a proper color manipulation library
        // like chroma.js or tinycolor2
        const shades = [
            { name: '50', factor: 0.95 },
            { name: '100', factor: 0.9 },
            { name: '200', factor: 0.8 },
            { name: '300', factor: 0.7 },
            { name: '400', factor: 0.6 },
            { name: '500', factor: 0.5 },
            { name: '600', factor: 0.4 },
            { name: '700', factor: 0.3 },
            { name: '800', factor: 0.2 },
            { name: '900', factor: 0.1 },
            { name: '950', factor: 0.05 },
        ];

        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);

        const shadeLines = shades.map(shade => {
            const shadeR = this._adjustColor(r, shade.factor);
            const shadeG = this._adjustColor(g, shade.factor);
            const shadeB = this._adjustColor(b, shade.factor);
            const shadeHex = `#${shadeR.toString(16).padStart(2, '0')}${shadeG.toString(16).padStart(2, '0')}${shadeB.toString(16).padStart(2, '0')}`.toUpperCase();
            return `          '${shade.name}': '${shadeHex}',`;
        });

        return shadeLines.join('\n');
    }

    /**
     * Adjust a color channel value
     * @param {number} value - Color channel value (0-255)
     * @param {number} factor - Adjustment factor
     * @returns {number} Adjusted value
     * @private
     */
    _adjustColor(value, factor) {
        return Math.min(255, Math.max(0, Math.round(value + (255 - value) * (1 - factor))));
    }

    /**
     * Build a minimal Tailwind CSS configuration (just the colors)
     * @param {Array<Object>} colors - Array of color objects
     * @returns {string} Minimal Tailwind config
     */
    buildMinimalConfig(colors) {
        const colorEntries = colors.map((color, index) => {
            const name = colorNames[index] || `color${index + 1}`;
            const hex = color.hex?.value || color;
            return `${name}: '${hex}'`;
        });

        return `colors: {\n  ${colorEntries.join(',\n  ')}\n}`;
    }

    /**
     * Build a CSS custom properties version
     * @param {Array<Object>} colors - Array of color objects
     * @returns {string} CSS custom properties
     */
    buildCssVariables(colors) {
        const entries = colors.map((color, index) => {
            const name = colorNames[index] || `color${index + 1}`;
            const hex = color.hex?.value || color;
            return `  --${name}: ${hex};`;
        });

        return `:root {\n${entries.join('\n')}\n}`;
    }
}

// Export singleton instance
export const tailwindBuilder = new TailwindBuilder();
export default TailwindBuilder;
