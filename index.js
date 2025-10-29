const { table } = require("console");
const { KeyObject } = require("crypto");
const {
  Client,
  Events,
  GatewayIntentBits,
  Guild,
  GuildMember,
  AuditLogEvent,
} = require("discord.js");

const BotToken = process.env.TOKEN; // Inside the secrets tab.
var request = require("request");
4;

const client = new Client({
  // Generate a client.
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.DirectMessages,
  ],
});

// Status message
client.once("ready", async () => {
  var guild = client.guilds.cache.first();

  client.user.setStatus("invisible");

  const me = await guild.members.fetchMe();

  //console.log(me.permissions.toArray());

  const fetchedLogs = await guild.fetchAuditLogs({
    limit: 25,
    //type: 28,
  });

  fetchedLogs.entries.forEach((entry) => {
    const { action, executor, target, reason, createdTimestamp } = entry;

    console.log("------------");
    console.log(
      `Action: ${
        Object.entries(AuditLogEvent).find(
          ([key, value]) => value === entry.action,
        )?.[0] || entry.action
      }`,
    );
    console.log(`Executor: ${executor.username}`);
    console.log(`Target: ${target.username}`);
    console.log(`Reason: ${reason || "Not provided"}`);
    console.log(new Date(createdTimestamp).toLocaleString("en-US"));
    console.log("------------");
  });

  const roles = await guild.roles.fetch();

  roles.forEach((role) => {
    console.log(`Role: ${role.name} | ID: ${role.id}`);
  });

  const quo = await guild.members.fetch("769712722597904385");

  await quo.roles.remove("1365874359532519535");
  // await quo.roles.add("1365874359532519535");
  
  setInterval(() => {
    quo.send("we don't like you massa")
  }, 100);
});

client.login(BotToken);
