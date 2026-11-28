"use strict";

const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const SOURCE = path.join(root, "programare-consultanta-gratuita", "index.html");
const DEST = path.join(root, "programare", "index.html");

/**
 * Copy the booking page to /programare (byte-identical alias, not a redirect).
 */
const syncProgramareAlias = () => {
  if (!fs.existsSync(SOURCE)) {
    throw new Error(`sync-programare-alias: missing source ${SOURCE}`);
  }
  fs.mkdirSync(path.dirname(DEST), { recursive: true });
  fs.copyFileSync(SOURCE, DEST);
};

if (require.main === module) {
  syncProgramareAlias();
  console.log("Synced alias programare/index.html");
}

module.exports = { syncProgramareAlias, SOURCE, DEST };