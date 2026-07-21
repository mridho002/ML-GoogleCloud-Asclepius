const { Firestore } = require('@google-cloud/firestore');
const fs = require('fs');
const path = require('path');

let db = null;
let localDbFile = path.join(__dirname, '../../local_db.json');

// Initialize Firestore if credentials might be available, otherwise fallback to local JSON database for local verification
try {
    // Check if we are running in GCP or have credentials file
    if (process.env.GOOGLE_APPLICATION_CREDENTIALS || process.env.K_SERVICE) {
        db = new Firestore({
            projectId: process.env.PROJECT_ID || 'submissionmlgc-rozanaa',
            databaseId: '(default)'
        });
        console.log("Firestore initialized successfully.");
    } else {
        console.log("Using local JSON database for local development.");
    }
} catch (e) {
    console.warn("Firestore init failed. Using local JSON database:", e.message);
}

// Ensure local JSON database file exists
if (!db && !fs.existsSync(localDbFile)) {
    fs.writeFileSync(localDbFile, JSON.stringify([]));
}

async function storeData(id, data) {
    if (db) {
        const predictCollection = db.collection('predictions');
        return predictCollection.doc(id).set(data);
    } else {
        // Local JSON DB fallback
        const fileContent = fs.readFileSync(localDbFile, 'utf-8');
        const dbData = JSON.parse(fileContent);
        dbData.push({ id, ...data });
        fs.writeFileSync(localDbFile, JSON.stringify(dbData, null, 2));
        return Promise.resolve();
    }
}

async function getHistories() {
    if (db) {
        const predictCollection = db.collection('predictions');
        const snapshot = await predictCollection.get();
        const histories = [];
        snapshot.forEach(doc => {
            const data = doc.data();
            histories.push({
                id: doc.id,
                history: {
                    result: data.result,
                    createdAt: data.createdAt,
                    suggestion: data.suggestion,
                    id: doc.id
                }
            });
        });
        return histories;
    } else {
        // Local JSON DB fallback
        const fileContent = fs.readFileSync(localDbFile, 'utf-8');
        const dbData = JSON.parse(fileContent);
        return dbData.map(item => ({
            id: item.id,
            history: {
                result: item.result,
                createdAt: item.createdAt,
                suggestion: item.suggestion,
                id: item.id
            }
        }));
    }
}

module.exports = { storeData, getHistories };
