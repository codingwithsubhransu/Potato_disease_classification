const API_BASE_URL = "http://localhost:8000";

/**
 * Health check - GET /health
 */
export async function healthCheck() {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) {
        throw new Error(`Health check failed: ${response.status}`);
    }
    return response.json();
}

/**
 * Predict potato disease - POST /predict
 * @param {File} file - Image file to classify
 * @returns {Promise<{predicted_class: string, confidence: number}>}
 */
export async function predictDisease(file) {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${API_BASE_URL}/predict`, {
        method: "POST",
        body: formData,
    });

    if (!response.ok) {
        throw new Error(`Prediction failed: ${response.status}`);
    }

    return response.json();
}
