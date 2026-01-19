# UI Design Assistant Discord Bot - Architecture Plan

## Project Overview

A Discord bot that helps developers generate color palettes and convert them to Tailwind CSS configuration snippets. The bot uses The Color API to fetch complementary color schemes and displays them in beautiful Discord Embeds.

## Technology Stack

- **Language**: JavaScript (Node.js)
- **Discord Library**: discord.js v14 (latest)
- **Color API**: The Color API (https://www.thecolorapi.com/)
- **Environment**: dotenv for configuration management

## Architecture Diagram

```mermaid
graph TB
    A[Discord User] -->|/palette [hex]| B[Discord Bot]
    B --> C[Command Handler]
    C --> D[Hex Validator]
    D -->|Valid Hex| E[Color API Client]
    D -->|Invalid Hex| F[Error Handler]
    E --> G[Color Harmony Generator]
    G --> H[Tailwind Config Builder]
    H --> I[Embed Formatter]
    I --> J[Discord Embed Response]
    J --> A
    F --> J
```

## Project Structure

```
the-tailwind-wizard/
├── src/
│   ├── commands/
│   │   ├── palette.js          # Main palette command
│   │   ├── complementary.js    # Complementary colors
│   │   ├── analogous.js        # Analogous colors
│   │   ├── triadic.js          # Triadic colors
│   │   ├── split-complementary.js
│   │   └── random.js           # Random palette generator
│   ├── services/
│   │   ├── colorApi.js         # The Color API integration
│   │   ├── tailwindBuilder.js  # Tailwind CSS config builder
│   │   └── embedFormatter.js   # Discord embed formatting
│   ├── utils/
│   │   ├── hexValidator.js     # Hex code validation
│   │   ├── colorHarmony.js     # Color harmony calculations
│   │   └── contrastChecker.js  # Color contrast ratio calculator
│   ├── handlers/
│   │   ├── commandHandler.js   # Slash command registration
│   │   └── errorHandler.js     # Error handling
│   └── index.js                # Bot entry point
├── config/
│   └── commands.json           # Command definitions
├── .env.example                # Environment variables template
├── .gitignore
├── package.json
├── README.md
└── plans/
    └── ui-design-assistant-bot.md
```

## Core Features

### 1. Main Commands

| Command | Description | Example |
|---------|-------------|---------|
| `/palette [hex]` | Generate complementary palette from base color | `/palette #3B82F6` |
| `/complementary [hex]` | Get complementary colors | `/complementary #10B981` |
| `/analogous [hex]` | Get analogous colors | `/analogous #F59E0B` |
| `/triadic [hex]` | Get triadic colors | `/triadic #8B5CF6` |
| `/split-complementary [hex]` | Get split-complementary colors | `/split-complementary #EC4899` |
| `/random` | Generate a random color palette | `/random` |

### 2. Color Harmonies Supported

- **Complementary**: Colors opposite on the color wheel
- **Analogous**: Colors adjacent on the color wheel
- **Triadic**: Three colors evenly spaced on the color wheel
- **Split-Complementary**: Base color + two adjacent to its complement
- **Tetradic**: Four colors forming two complementary pairs
- **Monochromatic**: Variations of the same hue

### 3. Unique Features

1. **Tailwind CSS Configuration Snippet**: Auto-generates ready-to-use Tailwind config
2. **Color Contrast Checker**: Shows WCAG compliance for accessibility
3. **Visual Color Swatches**: Embed displays actual colors
4. **Copy-Ready Code**: One-click copy for Tailwind config
5. **Random Palette Generator**: Inspiration for new projects
6. **Color Name Detection**: Shows the name of the input color

## API Integration

### The Color API Endpoints

```javascript
// Get color scheme
GET https://www.thecolorapi.com/scheme?hex={hex}&mode={mode}&count={count}

// Get color info
GET https://www.thecolorapi.com/id?hex={hex}

// Mode options: monochrome, monochrome-dark, monochrome-light, analogic, 
// complement, analogic-complement, triad, quad
```

### API Response Structure

```json
{
  "scheme": {
    "colors": [
      {
        "hex": {
          "value": "#3B82F6",
          "clean": "3B82F6"
        },
        "rgb": {
          "r": 59,
          "g": 130,
          "b": 246
        },
        "hsl": {
          "h": 217,
          "s": 91,
          "l": 60
        },
        "name": {
          "value": "Blue",
          "closest_named_hex": "#0000FF"
        }
      }
    ]
  }
}
```

## Tailwind CSS Configuration Template

```javascript
// Generated Tailwind config snippet
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#EF4444',
        accent: '#10B981',
        neutral: '#6B7280',
        background: '#F9FAFB',
        surface: '#FFFFFF'
      }
    }
  }
}
```

## Discord Embed Design

```
┌─────────────────────────────────────────────┐
│ 🎨 Color Palette Generator                 │
├─────────────────────────────────────────────┤
│                                             │
│  Base Color: #3B82F6 (Blue)                │
│                                             │
│  Primary:     [████████] #3B82F6           │
│  Secondary:   [████████] #EF4444           │
│  Accent:      [████████] #10B981           │
│  Neutral:     [████████] #6B7280           │
│  Background:  [████████] #F9FAFB           │
│  Surface:     [████████] #FFFFFF           │
│                                             │
├─────────────────────────────────────────────┤
│ 📋 Tailwind CSS Configuration              │
│ ```javascript                               │
│ module.exports = {                          │
│   theme: {                                  │
│     extend: {                               │
│       colors: {                             │
│         primary: '#3B82F6',                 │
│         secondary: '#EF4444',               │
│         // ...                              │
│       }                                     │
│     }                                       │
│   }                                         │
│ }                                           │
│ ```                                         │
├─────────────────────────────────────────────┤
│ ♿ WCAG Contrast: AA compliant               │
│                                             │
│ Use /help for more commands                 │
└─────────────────────────────────────────────┘
```

## Implementation Details

### Hex Validation Logic

```javascript
function validateHex(hex) {
  // Remove # if present
  hex = hex.replace(/^#/, '');
  
  // Check if valid 6-digit hex
  const isValid = /^[0-9A-Fa-f]{6}$/.test(hex);
  
  if (!isValid) {
    throw new Error('Invalid hex code. Please use format: #RRGGBB or RRGGBB');
  }
  
  return `#${hex.toUpperCase()}`;
}
```

### Color Harmony Mapping to API

```javascript
const harmonyMap = {
  complementary: 'complement',
  analogous: 'analogic',
  triadic: 'triad',
  'split-complementary': 'analogic-complement',
  tetradic: 'quad',
  monochromatic: 'monochrome'
};
```

### Tailwind Config Builder Logic

```javascript
function buildTailwindConfig(colors) {
  const colorNames = ['primary', 'secondary', 'accent', 'neutral', 'background', 'surface'];
  const config = colorNames.map((name, index) => {
    return `    ${name}: '${colors[index].hex.value}'`;
  }).join(',\n');
  
  return `module.exports = {
  theme: {
    extend: {
      colors: {
${config}
      }
    }
  }
}`;
}
```

## Environment Variables

```env
# Discord Bot Configuration
DISCORD_TOKEN=your_bot_token_here
DISCORD_CLIENT_ID=your_client_id_here
DISCORD_GUILD_ID=optional_guild_id_for_testing

# API Configuration (The Color API is free, no key needed)
COLOR_API_BASE_URL=https://www.thecolorapi.com

# Bot Settings
BOT_PREFIX=!
EMBED_COLOR=#3B82F6
```

## Error Handling

1. **Invalid Hex Format**: Clear error message with example
2. **API Failures**: Graceful fallback with cached colors
3. **Rate Limiting**: Inform users and suggest retry
4. **Network Issues**: User-friendly error with retry suggestion

## Testing Strategy

1. Unit tests for hex validation
2. Unit tests for color harmony calculations
3. Integration tests with The Color API
4. Mock Discord interactions for command testing
5. Visual testing of embed formatting

## Deployment Considerations

- Use environment variables for sensitive data
- Implement proper logging
- Set up health checks
- Use process managers like PM2 for production
- Consider using a hosting service like Railway, Render, or Heroku

## Future Enhancements

1. Save favorite palettes per user
2. Export palettes to Figma/Sketch
3. Gradient generator
4. Dark mode palette generator
5. Color blindness simulation
6. Palette sharing between servers
7. Web dashboard for palette management
