const { postPredictHandler, getHistoriesHandler } = require('./handler');

const routes = [
    {
        path: '/predict',
        method: 'POST',
        handler: postPredictHandler,
        options: {
            payload: {
                allow: 'multipart/form-data',
                multipart: true,
                output: 'data',
                parse: true,
                maxBytes: 1000000 // Limit payload size to exactly 1,000,000 bytes
            }
        }
    },
    {
        path: '/predict/histories',
        method: 'GET',
        handler: getHistoriesHandler
    }
];

module.exports = routes;
