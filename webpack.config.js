import path from 'path';

export default {
  entry: './src/app.js',
  output: {
    filename: 'bundle.js',
    path: path.resolve('dist'),
    clean: true,
  },
  mode: 'production',
  devtool: 'source-map',
};