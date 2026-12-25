const { Events, ActivityType, PresenceUpdateStatus } = require("discord.js");
const gradient = require("gradient-string");
const chalk = require("chalk");
const config = require("../../config.json");
const print = require("../helpers/print")

module.exports = {
  name: Events.ClientReady,
  once: true,

  execute(client) {
    client.user.setPresence({
      activities: [{ name: config.activity, type: ActivityType.Watching }],
      status: PresenceUpdateStatus.Online,
    });
    print.debug(
      `Set bot presence to online and activity to watching '${config.activity}'.`,
    );
    console.log(
      chalk.bold(
        gradient.pastel(
          "\nThe bot is ready! Logged in as " + client.user.tag + ".\n",
        ),
      ),
    );
  },
};
