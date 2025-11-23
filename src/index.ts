import { add } from "./commands/add";

const [command, ...args] = process.argv.slice(2);

(async () => {
    try {
      if(command === "add") return add(args.join(" "));
      console.log("Unknown command or incorrect usage.");
    } catch (err) {
      console.error(err);
    }
  })();