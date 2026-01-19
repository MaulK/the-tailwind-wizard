# 🚀 Quick Start Guide

Get your UI Design Assistant bot up and running in 5 minutes!

## Step 1: Create a Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and give it a name (e.g., "The Tailwind Wizard")
3. Go to the "Bot" tab and click "Add Bot"
4. Under "Privileged Gateway Intents", enable:
   - ✅ Message Content Intent
   - ✅ Server Members Intent (optional)
5. Click "Reset Token" and copy your **Bot Token**

## Step 2: Get Your Client ID

1. In the Developer Portal, go to "OAuth2" > "URL Generator"
2. Under "Scopes", check:
   - ✅ `bot`
   - ✅ `applications.commands`
3. Under "Bot Permissions", check:
   - ✅ Send Messages
   - ✅ Embed Links
   - ✅ Use Slash Commands
4. Copy the URL and open it in your browser to invite the bot to your server
5. Your **Application ID** is shown at the top of the page (General Information tab)

## Step 3: Set Up the Project

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

## Step 4: Configure Environment Variables

Edit your `.env` file:

```env
DISCORD_TOKEN=your_bot_token_here          # From Step 1
DISCORD_CLIENT_ID=your_client_id_here      # From Step 2
DISCORD_GUILD_ID=optional_guild_id         # Optional: For faster testing
```

**Optional - Get Guild ID for faster testing:**
1. Enable Developer Mode in Discord (Settings > Advanced)
2. Right-click on your server and "Copy ID"

## Step 5: Deploy Commands

```bash
npm run deploy-commands
```

## Step 6: Start the Bot

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

## Step 7: Test the Bot

In Discord, try these commands:

```
/palette #3B82F6
/random
/help
```

## 🎉 You're Done!

Your UI Design Assistant bot is now ready to help you generate beautiful color palettes!

## Troubleshooting

### Commands not showing up?
- Wait a few minutes after deploying commands (global commands can take up to 1 hour)
- For instant updates, use `DISCORD_GUILD_ID` for guild-specific commands

### Bot not responding?
- Check that you've invited the bot to your server
- Verify the bot has "Send Messages" and "Use Slash Commands" permissions
- Check the console for error messages

### Invalid token error?
- Make sure you copied the **Bot Token**, not the Client Secret
- Try resetting the token and updating your `.env` file

## Need Help?

- Check the full [README.md](README.md) for detailed documentation
- Open an issue on GitHub for bugs or feature requests
