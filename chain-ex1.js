import { PromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";
import dotenv from "dotenv";
import { StringOutputParser } from "@langchain/core/output_parsers";



dotenv.config();
const model = new ChatOpenAI({
      model: "gpt-4.1-mini",
      temperature: 0.7,
    });

export const findFiveInterestingpoint=async(req,res)=>{
    try{
        const {topic}=req.body;
        if(!topic){
            return res.status(404).json({mesaage:"Topic is requiered"});
        }
         const prompt = new PromptTemplate({
         template: "Generate 5 interesting facts about {topic}",
      inputVariables: ["topic"],
    });
     const parser = new StringOutputParser();
    const chain = prompt.pipe(model).pipe(parser);

    const result = await chain.invoke({ topic });

    return res.status(200).json({
      success: true,
      facts: result,
    });
    
    }catch(error){
        console.log("error",error)

    }
}
