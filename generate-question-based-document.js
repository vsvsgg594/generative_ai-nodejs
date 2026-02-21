import { OpenAIEmbeddings } from "@langchain/openai";
import cosineSimilarity from "compute-cosine-similarity";
import dotenv from "dotenv";

dotenv.config();

const embeddingModel = new OpenAIEmbeddings({
  model: "text-embedding-3-large",
  dimensions: 120,
});

const documents = [
  "Virat Kohli is known for his insane consistency, aggressive mindset, and record-breaking run-scoring ability across all formats.",
  "Rohit Sharma, also called the Hitman, combines effortless timing with deadly power to dominate bowlers, especially in limited-overs cricket.",
  "MS Dhoni remains the coolest captain in cricket history, famous for his calm brain, clutch finishes, and unmatched leadership legacy.",
  "Sachin Tendulkar is worshipped as the God of Cricket for his unreal technique, longevity, and the way he inspired generations of fans.",
  "Jasprit Bumrah terrifies batters with his awkward action, brutal yorkers, and elite ability to control pressure in death overs."
];

let docEmbeddingsCache = null;

export const querySimilarity = async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ message: "Query is required" });
    }

    if (!docEmbeddingsCache) {
      docEmbeddingsCache = await embeddingModel.embedDocuments(documents);
    }

    const queryEmbedding = await embeddingModel.embedQuery(query);

    let bestScore = -Infinity;
    let bestIndex = -1;

    docEmbeddingsCache.forEach((vector, index) => {
      const similarity = cosineSimilarity(queryEmbedding, vector);
      if (similarity > bestScore) {
        bestScore = similarity;
        bestIndex = index;
      }
    });

    return res.status(200).json({
      score: bestScore,
      document: documents[bestIndex],
    });
  } catch (error) {
    console.error("Error in querySimilarity:", error);
    return res.status(500).json({ message: "Error: " + error.message });
  }
};
