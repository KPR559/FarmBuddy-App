module.exports = function(api) {
    api.cache(true);
    return {
      presets: ['babel-preset-expo'],
      plugins: [
        'react-native-paper/babel',
        [
          'module-resolver',
          {
            root: ['./src'],
            extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
            alias: {
              '@': './src',
              '@components': './src/components',
              '@screens': './src/screens',
              '@constants': './src/constants',
              '@navigation': './src/navigation',
              '@assets': './assets'
            }
          }
        ]
      ]
    };
  };
  