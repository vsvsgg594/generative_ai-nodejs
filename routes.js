import express from "express";
import {queryByUser} from "./controller.js";
import {generateReseachPaper} from "./generate-reseacher-paper-controller.js";
import {findFiveInterestingpoint} from "./chain-ex1.js";
import {analyzeFeedback} from "./contidional-chain.js";
import {querySimilarity} from './generate-question-based-document.js';

const router=express.Router();

router.post("/query",queryByUser);
router.post("/research-paper",generateReseachPaper);
router.post("/chain",findFiveInterestingpoint);
router.post("/feedback",analyzeFeedback);
router.post("/cosine-similarity", querySimilarity);


export default router;
