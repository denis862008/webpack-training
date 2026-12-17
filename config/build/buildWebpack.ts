import webpack from 'webpack';

import {buildDevServer, buildLoaders, buildPlugins, buildResolves} from './';
import {BuildOptions} from './types/types';

export function buildWebpack(options: BuildOptions): webpack.Configuration {
    const {mode, paths} = options
    const isDev = mode === 'development';

    return {
        mode: mode,
        entry: paths.entry,
        output: {
            filename: '[name].[contenthash].js',
            path: paths.output,
            clean: true
        },
        module: {
            rules: buildLoaders(options),
        },
        resolve: buildResolves(options),
        devtool: isDev && 'inline-source-map',
        devServer: isDev ? buildDevServer(options): undefined,
        plugins: buildPlugins(options)
    }
}
