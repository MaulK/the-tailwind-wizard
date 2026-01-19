import axios from 'axios';
import { getApiMode } from '../utils/colorHarmony.js';

/**
 * Color API Service
 * Integrates with The Color API (https://www.thecolorapi.com/)
 */
class ColorApiService {
    constructor(baseUrl = 'https://www.thecolorapi.com') {
        this.baseUrl = baseUrl;
        this.client = axios.create({
            baseURL: baseUrl,
            timeout: 10000,
        });
    }

    /**
     * Get color information
     * @param {string} hex - The hex color code
     * @returns {Promise<Object>} Color information
     */
    async getColorInfo(hex) {
        try {
            const cleanHex = hex.replace(/^#/, '');
            const response = await this.client.get(`/id?hex=${cleanHex}`);
            return response.data;
        } catch (error) {
            throw new Error(`Failed to fetch color info: ${error.message}`);
        }
    }

    /**
     * Get a color scheme based on harmony mode
     * @param {string} hex - The base hex color code
     * @param {string} harmony - The harmony type (complementary, analogous, etc.)
     * @param {number} count - Number of colors to return (default: 6)
     * @returns {Promise<Object>} Color scheme data
     */
    async getColorScheme(hex, harmony = 'complementary', count = 6) {
        try {
            const cleanHex = hex.replace(/^#/, '');
            const mode = getApiMode(harmony);

            const response = await this.client.get(
                `/scheme?hex=${cleanHex}&mode=${mode}&count=${count}`
            );

            return response.data;
        } catch (error) {
            if (error.response) {
                throw new Error(
                    `API Error: ${error.response.status} - ${error.response.data.message || 'Unknown error'}`
                );
            } else if (error.request) {
                throw new Error('No response from Color API. Please try again later.');
            } else {
                throw new Error(`Failed to fetch color scheme: ${error.message}`);
            }
        }
    }

    /**
     * Get multiple color schemes for different harmonies
     * @param {string} hex - The base hex color code
     * @param {Array<string>} harmonies - Array of harmony types
     * @returns {Promise<Object>} Object with harmony types as keys and schemes as values
     */
    async getMultipleSchemes(hex, harmonies = ['complementary', 'analogous', 'triadic']) {
        const schemes = {};
        const promises = harmonies.map(async harmony => {
            try {
                const scheme = await this.getColorScheme(hex, harmony);
                schemes[harmony] = scheme;
            } catch (error) {
                schemes[harmony] = null;
            }
        });

        await Promise.all(promises);
        return schemes;
    }
}

// Export singleton instance
export const colorApi = new ColorApiService();
export default ColorApiService;
