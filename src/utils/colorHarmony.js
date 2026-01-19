/**
 * Color harmony mapping to The Color API modes
 */
export const harmonyMap = {
    complementary: 'complement',
    analogous: 'analogic',
    triadic: 'triad',
    'split-complementary': 'analogic-complement',
    tetradic: 'quad',
    monochromatic: 'monochrome',
    monochrome: 'monochrome'
};

/**
 * Color names for palette generation
 */
export const colorNames = [
    'primary',
    'secondary',
    'accent',
    'neutral',
    'background',
    'surface'
];

/**
 * Get API mode for a given harmony type
 * @param {string} harmony - The harmony type
 * @returns {string} The API mode
 */
export function getApiMode(harmony = 'complementary') {
    return harmonyMap[harmony] || 'complement';
}

/**
 * Generate a random hex color
 * @returns {string} A random hex color code
 */
export function generateRandomHex() {
    const hex = Math.floor(Math.random() * 16777215).toString(16);
    return `#${hex.padStart(6, '0').toUpperCase()}`;
}

/**
 * Convert hex to RGB
 * @param {string} hex - The hex color code
 * @returns {Object} RGB values {r, g, b}
 */
export function hexToRgb(hex) {
    const cleanHex = hex.replace(/^#/, '');
    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);
    return { r, g, b };
}

/**
 * Calculate luminance of a color
 * @param {Object} rgb - RGB values {r, g, b}
 * @returns {number} The luminance value
 */
export function calculateLuminance(rgb) {
    const { r, g, b } = rgb;
    const [rs, gs, bs] = [r, g, b].map(c => {
        c = c / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Calculate contrast ratio between two colors
 * @param {string} hex1 - First hex color
 * @param {string} hex2 - Second hex color
 * @returns {number} The contrast ratio
 */
export function calculateContrastRatio(hex1, hex2) {
    const lum1 = calculateLuminance(hexToRgb(hex1));
    const lum2 = calculateLuminance(hexToRgb(hex2));
    const lighter = Math.max(lum1, lum2);
    const darker = Math.min(lum1, lum2);
    return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Check WCAG compliance for contrast
 * @param {number} ratio - The contrast ratio
 * @returns {Object} WCAG compliance status
 */
export function checkWcagCompliance(ratio) {
    return {
        aaNormal: ratio >= 4.5,
        aaLarge: ratio >= 3,
        aaaNormal: ratio >= 7,
        aaaLarge: ratio >= 4.5,
        ratio: ratio.toFixed(2)
    };
}
