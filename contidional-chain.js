import { ChatOpenAI } from "@langchain/openai";
import { z } from "zod";
import { PromptTemplate } from "@langchain/core/prompts";
import {
  RunnableBranch,
  RunnableLambda,
  RunnableSequence,
} from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";

import dotenv from "dotenv";
dotenv.config();

const model = new ChatOpenAI({
  modelName: "gpt-4o-mini",
  temperature: 0,
});

const feedbackSchema = z.object({
  sentiment: z.enum(["positive", "negative"]),
});

class ZodOutputParser extends StringOutputParser {
  constructor(schema) {
    super();
    this.schema = schema;
  }

  async parse(text) {
    return this.schema.parse(JSON.parse(text));
  }

  getFormatInstructions() {
    return `Return JSON like: {"sentiment":"positive"}`;
  }
}

const parser = new ZodOutputParser(feedbackSchema);
const prompt1 = PromptTemplate.fromTemplate(`
Classify the sentiment of the following feedback text into positive or negative:

{feedback}

{format_instructions}
`);

const promptPositive = PromptTemplate.fromTemplate(`
Write an appropriate friendly reply to this POSITIVE feedback:
{feedback}
`);

const promptNegative = PromptTemplate.fromTemplate(`
Write an appropriate friendly reply to this NEGATIVE feedback:
{feedback}
`);

const classifierChain = RunnableSequence.from([
  (input) => ({
    feedback: input.feedback,
    format_instructions: parser.getFormatInstructions(),
    original: input.feedback, 
  }),
  prompt1,
  model,
  parser,
  (output, input) => ({
    ...output,
    feedback: input.original,
  }),
]);

const branchChain = RunnableBranch.from([
  [
    (output) => output.sentiment === "positive",
    RunnableSequence.from([promptPositive, model]),
  ],
  [
    (output) => output.sentiment === "negative",
    RunnableSequence.from([promptNegative, model]),
  ],

  new RunnableLambda(() => "Could not determine sentiment"),
]);

const chain = RunnableSequence.from([classifierChain, branchChain]);

export const analyzeFeedback = async (req, res) => {
  try {
    const { feedback } = req.body;

    if (!feedback) {
      return res.status(400).json({ error: "feedback is required" });
    }

    const result = await chain.invoke({ feedback });

    res.status(200).json({
  message: "Feedback processed successfully",
  response: (result?.content || result)?.trim(),
});

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong processing feedback" });
  }
};
