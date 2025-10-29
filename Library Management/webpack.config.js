const path=require('path');
const HTMLWebpackPlugin=require('html-webpack-plugin');

module.exports={

    entry:'./src/index.js',
    output:{
        filename:'main.js',
        path:path.resolve(__dirname,'dist'),
        clean:true
    },

    module:{
        rules:[
            {
            test:/\.css$/,
            use:['style-loader','css-loader']
        },
        {
            test:/\.(js|jsx)$/,
            exclude:/node_modules/,
            use:{
                    loader:'babel-loader'
            }
        },
        {
            test:/\.(jpg|jpeg|svg|png)$/,
            type:"asset/resource"
        },

    ]
    },
    mode:"development",
    plugins:[
        new HTMLWebpackPlugin({
            template:'./public/index.html',
            filename:'index.html'
        })
    ],

    resolve:{
        extensions:['.js','.jsx','.json'],
        alias:{
            '@component':path.resolve(__dirname,'src/components/')
        }
    },

    devServer: {
        static: path.join(__dirname, "dist"),
        port: 5001,
        open: true,
        historyApiFallback: true,
        hot: true
    },
    devtool: 'inline-source-map',

}