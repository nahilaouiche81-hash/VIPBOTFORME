# AGENTS.md

## Project Overview
This is a Discord bot project using discord.js v14.26.4 that loads commands from the `./commands` directory.

## Key Files
- `index.js`: Main bot entry point - loads and executes commands
- `deploy-commands.js`: Deploys commands to Discord API
- `.env`: Environment variables (TOKEN, CLIENT_ID, GUILD_ID)

## Setup
1. Ensure Node.js is installed
2. Run `npm install` to install discord.js and dotenv
3. Copy `.env.example` to `.env` and fill in values (or use existing .env)
4. Add command files to `./commands/` directory

## Running
- Start bot: `node index.js`
- Deploy commands: `node deploy-commands.js`

## Environment Variables
Required in `.env`:
- `TOKEN`: Discord bot token
- `CLIENT_ID`: Discord application ID  
- `GUILD_ID`: Discord guild ID

## Architecture Notes
- Uses discord.js Collection for command storage
- Commands are loaded dynamically from `./commands/*.js`
- Error handling: catches errors and replies with "Une erreur est survenue." (French for "An error occurred.")
- Only `GatewayIntentBits.Guilds` intent is enabled

## Testing
No tests configured - `npm test` exits with error message

## Common Issues
- Empty `./commands` directory - add command files to use bot functionality
- Missing .env file - bot will fail to start
- Discord API rate limits during command deployment
- Token expiration requires regeneration