require('dotenv').config();
const util = require('util');
if (!util.isNullOrUndefined) {
    util.isNullOrUndefined = (val) => val === null || val === undefined;
}
const Hapi = require('@hapi/hapi');
const routes = require('./routes');
const tf = require('@tensorflow/tfjs-node');
const path = require('path');

async function loadModel() {
    const defaultLocalPath = `file://${path.join(__dirname, '../model/model.json')}`;
    const modelUrl = process.env.MODEL_URL || defaultLocalPath;
    console.log(`Loading model from: ${modelUrl}`);
    return tf.loadGraphModel(modelUrl);
}

const init = async () => {
    const server = Hapi.server({
        port: process.env.PORT || 3000,
        host: process.env.HOST || '0.0.0.0',
        routes: {
            cors: {
                origin: ['*']
            }
        }
    });

    // Load model and store in server app state
    try {
        server.app.model = await loadModel();
        console.log("Model loaded successfully.");
    } catch (error) {
        console.error("Failed to load model:", error.message);
        process.exit(1);
    }

    server.route(routes);

    // Global error interceptor
    server.ext('onPreResponse', (request, h) => {
        const { response } = request;

        if (response.isBoom) {
            const statusCode = response.output.statusCode;

            // Handle Payload Too Large (file > 1MB)
            if (statusCode === 413) {
                const customResponse = h.response({
                    status: 'fail',
                    message: 'Payload content length greater than maximum allowed: 1000000'
                });
                customResponse.code(413);
                return customResponse;
            }

            // Handle other errors (like 400 Bad Request, file format error, etc.)
            const customResponse = h.response({
                status: 'fail',
                message: 'Terjadi kesalahan dalam melakukan prediksi'
            });
            customResponse.code(400);
            return customResponse;
        }

        return h.continue;
    });

    await server.start();
    console.log(`Server running on ${server.info.uri}`);
};

process.on('unhandledRejection', (err) => {
    console.error(err);
    process.exit(1);
});

init();
