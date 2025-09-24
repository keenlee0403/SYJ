
// This service uses the OpenAI-compatible proxy endpoint provided by the user.

const API_URL = "https://hiapi.online/v1/chat/completions";

// The API key should be configured as an environment variable.
// The user's example key was "sk-", which might be incomplete or a placeholder.
// We follow the project guidelines to use process.env.API_KEY.
const API_KEY = process.env.API_KEY;

const PROMPT = `Change the clothing of the person in Image 1 to the outfit from Image 2, while preserving the original facial features and ensuring highly accurate facial details. Make the body posture and movements look natural and well-coordinated, with ultra-high detail fidelity.`;

/**
 * Generates a try-on image using the specified proxy API.
 * @param personImage - Base64 data URL of the person's photo.
 * @param clothingImage - Base64 data URL of the clothing photo.
 * @returns A promise that resolves to the Base64 data URL of the generated image.
 */
export const generateTryOnImage = async (
  personImage: string,
  clothingImage: string
): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
    
  const payload = {
    model: "gemini-2.5-flash-image-preview",
    stream: false, // Non-streaming is simpler for handling a single image output.
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: PROMPT,
          },
          {
            type: "image_url",
            image_url: {
              url: personImage,
            },
          },
          {
            type: "image_url",
            image_url: {
              url: clothingImage,
            },
          },
        ],
      },
    ],
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({ error: { message: "Unknown error response" } }));
      console.error("API Error Response:", errorBody);
      throw new Error(`API request failed with status ${response.status}: ${errorBody.error?.message}`);
    }

    const result = await response.json();
    
    // Attempt to parse the image from the response. The structure can be unpredictable with proxies.
    // A common pattern for multimodal chat models is to return content as an array of parts.
    const content = result.choices?.[0]?.message?.content;
    
    if (Array.isArray(content)) {
      const imagePart = content.find((part: any) => part.type === "image_url");
      if (imagePart && imagePart.image_url && imagePart.image_url.url) {
        return imagePart.image_url.url;
      }
    }
    
    // If the primary parsing fails, we cannot proceed.
    console.error("Unexpected API response structure:", result);
    throw new Error("Could not find a valid image in the API response.");
    
  } catch (error) {
    console.error("Fetch API call failed:", error);
    if (error instanceof Error) {
        throw error;
    }
    throw new Error("An unexpected network error occurred.");
  }
};
