/**
 * Validates and normalizes a hex color code
 * @param {string} hex - The hex color code to validate
 * @returns {string} The normalized hex code with # prefix
 * @throws {Error} If the hex code is invalid
 */
export function validateHex(hex) {
    if (!hex || typeof hex !== 'string') {
        throw new Error('Please provide a hex color code.');
    }

    // Remove # if present
    let cleanHex = hex.trim().replace(/^#/, '');

    // Check if valid 6-digit hex
    const isValid = /^[0-9A-Fa-f]{6}$/.test(cleanHex);

    if (!isValid) {
        throw new Error(
            'Invalid hex code. Please use format: `#RRGGBB` or `RRGGBB` (e.g., #3B82F6)'
        );
    }

    // Return uppercase with # prefix
    return `#${cleanHex.toUpperCase()}`;
}

/**
 * Checks if a string is a valid hex color code
 * @param {string} hex - The hex color code to check
 * @returns {boolean} True if valid, false otherwise
 */
export function isValidHex(hex) {
    try {
        validateHex(hex);
        return true;
    } catch {
        return false;
    }
}
