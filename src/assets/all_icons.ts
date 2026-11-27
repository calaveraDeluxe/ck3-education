import { z } from "zod";
import icons from "../../scripts/icons.json";

console.log(icons);


const Icon = z.object({
  title: z.string(),
  url: z.string(),
  size: z.number(),
  mime: z.string(),
  sha1: z.string(),
  categories: z.array(z.string()),
});

const Icons = z.array(Icon);

export const allIcons = Icons.parse(icons);
