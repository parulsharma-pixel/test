import pkg from "../../package.json";
import tokens from "../../tokens/tokens.json";

export const REPO = "https://github.com/parulsharma-pixel/test";
export const VERSION = pkg.version;
export const NAME = (tokens as { $meta?: { name?: string } }).$meta?.name || "Design system";
