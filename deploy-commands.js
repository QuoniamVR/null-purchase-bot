const { SlashCommandBuilder } = require("@discordjs/builders");
const { REST } = require("@discordjs/rest");
const { Routes } = require("discord-api-types/v9");

const clientId = process.env.clientId;
const guildId = process.env.guildId;
const token = process.env.TOKEN;

const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Replies with pong!"),
  new SlashCommandBuilder()
    .setName("membercount")
    .setDescription("Returns the member count."),
  new SlashCommandBuilder()
    .setName("guildedannouncement")
    .setDescription("Sends an announcement to Guilded.")
    .addStringOption((option) =>
      option
        .setName("messageid")
        .setDescription("The messageid to retrieve content from."),
    ),
].map((command) => command.toJSON());

const rest = new REST({ version: "9" }).setToken(token);

rest
  .put(Routes.applicationGuildCommands(clientId, guildId), { body: commands })
  .then(() => console.log("Successfully registered application commands."))
  .catch(console.error);

// run "node deploy-commands.js" in the shell to deploy the commands
