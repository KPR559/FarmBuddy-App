const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add more file extensions to the resolver
config.resolver.assetExts.push(
  // Adds support for `.db` files for SQLite databases
  'db'
);

config.resolver.sourceExts.push(
  // Adds support for mjs files
  'mjs'
);

module.exports = config;
