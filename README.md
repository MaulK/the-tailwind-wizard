# 🎨 The Tailwind Wizard - UI Design Assistant Discord Bot

A Discord bot that helps developers generate beautiful color palettes and convert them to ready-to-use Tailwind CSS configuration snippets.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green.svg)

## ✨ Features

- **🌈 Multiple Color Harmonies**: Generate palettes using complementary, analogous, triadic, and split-complementary color schemes
- **📋 Tailwind CSS Config**: Get ready-to-use Tailwind CSS configuration snippets instantly
- **♿ Accessibility Checker**: Check WCAG compliance for color contrast ratios
- **🎲 Random Palettes**: Get inspired with randomly generated color palettes
- **🎯 User-Friendly**: Simple slash commands with intuitive input/output
- **🖼️ Visual Embeds**: Beautiful Discord embeds with color swatches and code blocks

## 🚀 Commands

| Command | Description | Example |
|---------|-------------|---------|
| `/palette [hex]` | Generate complementary palette | `/palette #3B82F6` |
| `/complementary [hex]` | Get complementary colors | `/complementary #10B981` |
| `/analogous [hex]` | Get analogous colors | `/analogous #F59E0B` |
| `/triadic [hex]` | Get triadic colors | `/triadic #8B5CF6` |
| `/split-complementary [hex]` | Get split-complementary colors | `/split-complementary #EC4899` |
| `/random` | Generate random palette | `/random` |
| `/contrast [hex1] [hex2]` | Check color contrast | `/contrast #3B82F6 #FFFFFF` |
| `/help` | Display help information | `/help` |

## 📦 Installation

### Prerequisites

- Node.js 18.0.0 or higher
- A Discord Bot Token ([Get one here](https://discord.com/developers/applications))
- A Discord Application Client ID

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/the-tailwind-wizard.git
   cd the-tailwind-wizard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Edit the `.env` file** with your Discord credentials:
   ```env
   DISCORD_TOKEN=your_bot_token_here
   DISCORD_CLIENT_ID=your_client_id_here
   DISCORD_GUILD_ID=optional_guild_id_for_testing
   ```

5. **Deploy slash commands** (for faster testing, include `DISCORD_GUILD_ID`):
   ```bash
   npm run deploy-commands
   ```

6. **Start the bot**
   ```bash
   npm start
   ```

   For development with auto-reload:
   ```bash
   npm run dev
   ```

## 🎯 Usage Examples

### Generate a Color Palette

```
/palette #3B82F6
```

The bot will respond with:

```
🎨 Color Palette Generator
Generated a Complementary palette based on #3B82F6 (Blue)

🌈 Color Palette
[████████] Primary
#3B82F6
rgb(59, 130, 246)

[████████] Secondary
#EF4444
rgb(239, 68, 68)

... (more colors)

📋 Tailwind CSS Configuration
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#EF4444',
        ...
      }
    }
  }
}

♿ Accessibility
Contrast Ratio: 4.52:1
✅ AA Compliant
```

### Check Color Contrast

```
/contrast #3B82F6 #FFFFFF
```

The bot will display the contrast ratio and WCAG compliance status.

## 🏗️ Project Structure

```
the-tailwind-wizard/
├── src/
│   ├── commands/          # Slash command implementations
│   ├── services/          # API integration and config builders
│   ├── utils/             # Validation and color utilities
│   ├── handlers/          # Command and error handlers
│   ├── scripts/           # Deployment scripts
│   └── index.js           # Bot entry point
├── plans/                 # Architecture documentation
├── .env.example           # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## 🔧 API Integration

The bot uses [The Color API](https://www.thecolorapi.com/) for color scheme generation. This API is free and doesn't require an API key.

### API Endpoints Used

- **Color Info**: `GET https://www.thecolorapi.com/id?hex={hex}`
- **Color Scheme**: `GET https://www.thecolorapi.com/scheme?hex={hex}&mode={mode}&count={count}`

## 🎨 Color Harmonies

| Harmony | Description |
|---------|-------------|
| **Complementary** | Colors opposite on the color wheel |
| **Analogous** | Colors adjacent on the color wheel |
| **Triadic** | Three colors evenly spaced on the color wheel |
| **Split-Complementary** | Base color + two adjacent to its complement |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [The Color API](https://www.thecolorapi.com/) for providing the color generation service
- [discord.js](https://discord.js.org/) for the Discord bot framework
- [Tailwind CSS](https://tailwindcss.com/) for the CSS framework inspiration

## 📞 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

Made with ❤️ for developers
