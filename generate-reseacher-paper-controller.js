import { ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";

const model = new ChatOpenAI({
  model: "gpt-3.5-turbo",
  temperature: 0.7
});

export const generateReseachPaper = async (req, res) => {
  try {
    const { topic, tone, length } = req.body;

    if (!topic || !tone || !length) {
      return res.status(400).json({ message: "topic, tone & length are required" });
    }

    const promptTemplate = ChatPromptTemplate.fromTemplate(`
You are an academic writer. Write a research paper based on the following details:

Topic: {topic}
Tone: {tone}
Length: {length}

Structure the paper with:
- Abstract
- Introduction
- Body with headings
- Data points / factual context
- Real-world examples
- Mathematical explanation or formula (ONLY if relevant to the topic)
  If no mathematical connection exists, clearly state: "No mathematically relevant information available."
- Conclusion
- References (fabricated but realistic)

Rules:
- Follow a professional research writing style.
- Avoid plagiarism and ensure originality.
- Do not invent unnecessary mathematical formulas if not relevant.
- If math is relevant, include at least one formula or computation example.
- Ensure logical flow and coherence.
`);


    const prompt = await promptTemplate.format({ topic, tone, length });

    const response = await model.invoke(prompt);

    return res.json({
      researchPaper: response.content
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
