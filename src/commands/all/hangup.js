module.exports = {
  name: "hangup",
  alias: ["endcall", "end", "disconnect"],
  description: "Hang up the call",
  usage: "{cmdName}",
  async execute(client, message, args) {
    const guildData = await message.client.persistence.get(
      String(message.guild.id),
    );

    if (guildData?.calling != true) {
      await client.persistence.set(String(message.guild.id), {
        calling: false,
      });
      return message.reply("☎️ you're not in a call with Ben!");
    }

    await client.persistence.set(String(message.guild.id), { calling: false });

    await message.reply("☎️ \\*telephone hangup sound\\*");
  },
};
