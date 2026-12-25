const { readdirSync } = require("node:fs");
const print = require("../../helpers/print");

module.exports = async (client) => {
  const evnFile = readdirSync("./src/events/").filter((file) =>
    file.endsWith(".js"),
  );

  let evnOn = 0;
  let evnOnce = 0;

  for (const f of evnFile) {
    const loc = `../../events/${f}`;
    const evn = require(loc);

    print.debug(`The event \`${f}\` has been loaded successfully!`);

    if (evn.once) {
      client.once(evn.name, (...args) => evn.execute(...args));
      evnOnce++;
    } else {
      client.on(evn.name, (...args) => evn.execute(...args));
      evnOn++;
    }
  }

  print.log(
    `Successfully loaded ${evnOnce} \`once\` and ${evnOn} \`on\` events.`,
  );
};
