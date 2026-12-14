import axios from "axios";
import fs from "fs";





const GEMINI_KEYS: string[] = [
    process.env.GEMINI_API_KEY_1 || "",
    process.env.GEMINI_API_KEY_2 || "",
    process.env.GEMINI_API_KEY_3 || "",
    process.env.GEMINI_API_KEY_4 || "",
    process.env.GEMINI_API_KEY_5 || "",
    process.env.GEMINI_API_KEY_6 || "",
].filter(Boolean);

// Vision model — gemini-flash-latest supports image input and has free tier available for these keys
const VISION_MODEL = "gemini-flash-latest";

const geminiClient = axios.create({
    baseURL: "https://generativelanguage.googleapis.com",
    headers: { "Content-Type": "application/json" },
});

// ─── Try all keys in order until one works ─────────────────────────────────
async function callGeminiVisionWithRotation(base64Image: string, mimeType: string): Promise<string> {
    let lastError: any;

    for (let i = 0; i < GEMINI_KEYS.length; i++) {
        const apiKey = GEMINI_KEYS[i];
        console.log(`[Gemini Vision] Trying key ${i + 1}/${GEMINI_KEYS.length}...`);

        try {
            const response = await geminiClient.post(
                `/v1beta/models/${VISION_MODEL}:generateContent?key=${apiKey}`,
                {
                    contents: [{
                        parts: [
                            {
                                text: "You are a maintenance expert. Look at this image and describe the maintenance issue in 1-2 clear sentences. Be specific about what the problem is and what needs to be fixed."
                            },
                            {
                                inline_data: {
                                    mime_type: mimeType,
                                    data: base64Image
                                }
                            }
                        ]
                    }]
                }
            );

            const result = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (result) {
                console.log(`[Gemini Vision] ✅ Key ${i + 1} worked! Result:`, result.substring(0, 80));
                return result;
            }

            return "AI scanning complete. No specific issues identified.";

        } catch (error: any) {
            const status = error?.response?.status;
            const msg = error?.response?.data?.error?.message || error?.message || "Unknown";

            console.warn(`[Gemini Vision] Key ${i + 1} failed (${status}): ${msg.substring(0, 80)}`);
            lastError = error;

            // Only rotate on quota/rate-limit errors (429) or permission errors (403)
            if (status === 429 || status === 403) {
                console.log(`[Gemini Vision] Quota hit on key ${i + 1}, trying next key...`);
                continue; // try next key
            }

            // For other errors (400 bad request, 500 server error), stop immediately
            break;
        }
    }

    const errMsg = lastError?.response?.data?.error?.message || lastError?.message || "Unknown error";
    console.error("[Gemini Vision] All keys exhausted. Last error:", errMsg);
    return `AI scanning failed: All API keys quota exhausted. Please try again later.`;
}

// ─── Analyze image from FILE PATH (used after ticket is saved) ─────────────
export const analyzeMaintenanceImage = async (imagePath: string): Promise<string> => {
    try {
        if (process.env.NODE_ENV === "test") return "Test AI diagnostic result.";

        if (!fs.existsSync(imagePath)) {
            console.error("[AI Diagnostic] Image not found:", imagePath);
            return "AI scanning failed: Image file not found.";
        }

        const base64Image = fs.readFileSync(imagePath, { encoding: "base64" });
        const mimeType = imagePath.endsWith(".png") ? "image/png"
            : imagePath.endsWith(".webp") ? "image/webp"
            : "image/jpeg";

        return await callGeminiVisionWithRotation(base64Image, mimeType);

    } catch (error: any) {
        console.error("[analyzeMaintenanceImage] Unexpected error:", error?.message);
        return `AI scanning failed: ${error?.message || "Unknown error"}`;
    }
};

// ─── Analyze image from BASE64 (used by /analyze-image API route) ──────────
export const analyzeImageBase64 = async (base64Image: string, mimeType: string): Promise<string> => {
    try {
        return await callGeminiVisionWithRotation(base64Image, mimeType);
    } catch (error: any) {
        console.error("[analyzeImageBase64] Unexpected error:", error?.message);
        return `AI scanning failed: ${error?.message || "Unknown error"}`;
    }
};
