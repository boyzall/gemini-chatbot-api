// TODO Import Library yang diperlukan
import 'dotenv/config';
import express  from 'express';
// import multer from 'multer';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// TODO buat variable app instance express
const app = express();
// TODO buat variable upload untuk multer
// const upload = multer();
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
// TODO buat variable gemini model yang akan digunakan
// * variable-variable diatas bisa kita panggil berkali-kali
const GEMINI_MODEL = "gemini-2.5-flash";

// TODO kita akan jalankan di port3000
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Server ready on http://localhost:${PORT}`));

app.post("/api/chat", async (req, res) => {
    const {conversation} = req.body;
    
    try{
        if(!Array.isArray(conversation)) throw new Error ('Message must be an array!');

        // ! error
        const contents = conversation.map(({role, text}) => ({
            role, 
            parts: [{text}] 
        }));

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents
        });

        res.status(200).json({result: response.text});
        // res.status(200).json({ result: response.response.text() });
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});


