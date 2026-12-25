const { readdirSync } = require("node:fs");
const print = require("../../helpers/print");

module.exports = async (client) => {
  const cmdFolder = readdirSync("./src/commands");

  for (const folder of cmdFolder) {
    const cmdFile = readdirSync(`./src/commands/${folder}`).filter((file) =>
      file.endsWith(".js"),
    );

    let cmdCount = 0;

    for (const file of cmdFile) {
      const cmd = require(`../../commands/${folder}/${file}`);
      cmdCount++;
      print.debug(
        `The legacy command \`${file}\` has been loaded successfully!`,
      );

      try {
        client.cmds.set(cmd.name, cmd);
      } catch (err) {
        return print.error(err);
      }

      print.log(`Successfully loaded ${client.cmds.size} legacy commands.`);
    }
  }
};
