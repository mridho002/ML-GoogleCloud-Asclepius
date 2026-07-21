const predictClassification = require('./services/predictService');
const { storeData, getHistories } = require('./services/storeData');
const { v4: uuidv4 } = require('uuid');

async function postPredictHandler(request, h) {
    const { image } = request.payload;
    const { model } = request.server.app;
    
    if (!model) {
        return h.response({
            status: 'fail',
            message: 'Model is not loaded yet'
        }).code(500);
    }
    
    // Perform prediction
    const { result, suggestion } = await predictClassification(model, image);
    
    const id = uuidv4();
    const createdAt = new Date().toISOString();
    
    const data = {
        id,
        result,
        suggestion,
        createdAt
    };
    
    // Store data to Firestore / Database
    await storeData(id, data);
    
    return h.response({
        status: 'success',
        message: 'Model is predicted successfully',
        data
    }).code(201);
}

async function getHistoriesHandler(request, h) {
    const data = await getHistories();
    return h.response({
        status: 'success',
        data
    }).code(200);
}

module.exports = { postPredictHandler, getHistoriesHandler };
