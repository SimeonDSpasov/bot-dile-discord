# Discord Voice Bot

## Overview
A TypeScript Discord bot that automatically connects to a voice channel and stays there 24/7 while muted.

## Recent Changes
- 2025-10-23: Initial project setup with discord.js and @discordjs/voice
- Bot automatically joins specified voice channel on startup
- Stays muted and connected with automatic reconnection on disconnect
- Note: Using 'ready' event which will be deprecated in discord.js v15 (will need migration to 'clientReady' event)

## Project Architecture
- **Runtime**: Node.js 20 with TypeScript
- **Main Library**: discord.js v14
- **Voice Support**: @discordjs/voice with opusscript encoder
- **Structure**: 
  - `src/bot.ts` - Main bot logic with voice connection handling
  - Auto-reconnection logic on disconnects

## Configuration Required
The bot needs three environment variables:
1. `DISCORD_TOKEN` - Bot token from Discord Developer Portal (managed via Discord integration)
2. `GUILD_ID` - The Discord server ID where the bot should join
3. `VOICE_CHANNEL_ID` - The specific voice channel ID to join

## How to Get IDs
1. Enable Developer Mode in Discord (User Settings → Advanced → Developer Mode)
2. Right-click on your server → Copy Server ID (this is GUILD_ID)
3. Right-click on the voice channel → Copy Channel ID (this is VOICE_CHANNEL_ID)

## Bot Permissions Required
- Connect (to join voice channels)
- Speak (even though it stays muted)
- View Channels

## Dependencies
- discord.js - Discord API wrapper
- @discordjs/voice - Voice connection support
- opusscript - Audio encoding (pure JS, no native compilation needed)
- libsodium-wrappers - Encryption for voice connections
