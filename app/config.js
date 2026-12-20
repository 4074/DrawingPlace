module.exports = {
    host: '0.0.0.0',
    port: 5201,
    proxy: [
        {
            context: ['/api'],
            target: 'http://localhost:5200',
            changeOrigin: true
        },
        {
            context: ['/socket.io'],
            target: 'http://localhost:5200',
            changeOrigin: true,
            ws: true
        }
    ]
}
