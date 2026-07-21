const tf = require('@tensorflow/tfjs-node');

async function predictClassification(model, imageBuffer) {
    try {
        // 1. Decode image buffer to tensor
        const tensor = tf.node
            .decodeImage(imageBuffer)
            .resizeBilinear([224, 224])
            .expandDims(0)
            .toFloat();
            
        // 2. Perform prediction
        const prediction = model.predict(tensor);
        const scoreArray = await prediction.data();
        const score = scoreArray[0];
        
        // 3. Clean up tensors to prevent memory leaks
        tensor.dispose();
        prediction.dispose();
        
        // 4. Map binary classification result
        // Threshold: > 0.50 is Cancer, <= 0.50 is Non-cancer
        const isCancer = score > 0.50;
        const result = isCancer ? 'Cancer' : 'Non-cancer';
        const suggestion = isCancer 
            ? 'Segera periksa ke dokter!' 
            : 'Penyakit kanker tidak terdeteksi.';
            
        return { result, suggestion };
    } catch (error) {
        throw new Error('Terjadi kesalahan dalam melakukan prediksi');
    }
}

module.exports = predictClassification;
