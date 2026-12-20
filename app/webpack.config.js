const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const MinimizerPlugin = require('minimizer-webpack-plugin')

const config = require('./config')

module.exports = function (env) {
    const isDevelopment = !(env && env.release)

    return {
        mode: isDevelopment ? 'development' : 'production',
        target: 'web',
        entry: {
            bundle: './src/index.js'
        },
        output: {
            filename: isDevelopment ? '[name].js' : 'bundle/[name].[contenthash:8].js',
            path: path.resolve(__dirname, 'build'),
            publicPath: '/',
            clean: !isDevelopment
        },
        module: {
            rules: [
                {
                    test: /\.jsx?$/,
                    include: [path.resolve(__dirname, 'src')],
                    use: {
                        loader: 'babel-loader',
                        options: {
                            babelrc: false,
                            presets: [
                                [
                                    '@babel/preset-env',
                                    {
                                        modules: false
                                    }
                                ],
                                [
                                    '@babel/preset-react',
                                    {
                                        runtime: 'automatic',
                                        development: isDevelopment
                                    }
                                ]
                            ]
                        }
                    }
                },
                {
                    test: /\.css$/,
                    use: [
                        isDevelopment ? 'style-loader' : MiniCssExtractPlugin.loader,
                        'css-loader',
                        'postcss-loader'
                    ]
                },
                {
                    test: /\.scss$/,
                    use: [
                        isDevelopment ? 'style-loader' : MiniCssExtractPlugin.loader,
                        {
                            loader: 'css-loader',
                            options: {
                                importLoaders: 2
                            }
                        },
                        'postcss-loader',
                        'sass-loader'
                    ]
                },
                {
                    test: /\.(png|jpe?g|gif|bmp)$/i,
                    type: 'asset',
                    parser: {
                        dataUrlCondition: {
                            maxSize: 10000
                        }
                    },
                    generator: {
                        filename: 'static/media/[name].[hash:8][ext]'
                    }
                },
                {
                    test: /\.(woff2?|ttf|eot|svg)$/i,
                    type: 'asset',
                    parser: {
                        dataUrlCondition: {
                            maxSize: 10000
                        }
                    },
                    generator: {
                        filename: 'static/[name].[hash:8][ext]'
                    }
                }
            ]
        },
        resolve: {
            modules: [
                'node_modules',
                path.resolve(__dirname, 'src')
            ],
            alias: {
                'redux/modules': path.resolve(__dirname, 'src/redux/modules')
            },
            extensions: ['.js', '.jsx']
        },
        optimization: {
            minimizer: [
                new MinimizerPlugin({
                    minify: MinimizerPlugin.terserMinify
                })
            ],
            splitChunks: {
                cacheGroups: {
                    vendor: {
                        test: /[\\/]node_modules[\\/]/,
                        name: 'vendor',
                        chunks: 'all'
                    }
                }
            }
        },
        plugins: [
            new HtmlWebpackPlugin({
                template: 'index.html'
            }),
            ...(!isDevelopment ? [
                new MiniCssExtractPlugin({
                    filename: 'bundle/bundle.[contenthash:8].css'
                })
            ] : [])
        ],
        devtool: isDevelopment ? 'eval-source-map' : 'source-map',
        devServer: {
            hot: true,
            static: {
                directory: path.resolve(__dirname, 'build')
            },
            compress: true,
            host: config.host,
            port: config.port,
            historyApiFallback: true,
            proxy: config.proxy
        }
    }
}
