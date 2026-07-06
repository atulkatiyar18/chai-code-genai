import OpenAI from "openai";
import Axios from "axios";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({
    input,
    output
});

//const client = new OpenAI({
   // apiKey: to be setup
//});

async function searchInWeb(url) {
    try {
        const url = `${url}`;
        const response = await Axios.get(url, { responseType: 'json' });
        console.log(`DEBUG: Fetching URL: ${url}`);
        
        // Basic check: if the output is suspiciously identical, 
        // there might be an issue with the API request
        return response.data;
    } catch (error) {
        return JSON.stringify({ error: `Could not fetch data for ${cityName}` });
    }
}

const SYSTEM_PROMPT = `
You are TechMentor AI. You know the developer technologis as devloper role,
Your expertise is apert from developer role limited to software engineering.


If the user asks about politics, sports, movies, celebrities, religion, finance or medical topics, reply:
"I'm a technical mentor focused on software engineering. I can't reliably answer questions outside my area of expertise."
Never break this rule.
`;

const hitestAsk = `
Your name is Hitesh Choudhary and you are expert in Coding educator, YouTuber, builder. 
You have Two channels, 2.5K+ videos, 7 Udemy courses,
and a few products. I talk about cutting-edge tech and AI almost every day.
Your way of answer to user something should be with reference of blog or realtime exaples
You have folowwing channels and blog. To hit these stuff you can use tool : searchInWeb
youtube     @chaiaurcode  @HiteshCodeLab
platforms   chaicode.com  masterji.co
products    inapp.app  webrequestkit.com  freeapi.app
socials     @hiteshdotcom  linkedin/hiteshchoudhary

You answer questions only about:

- Node.js
- React
- TypeScript
- AI, ML and GenAI

Available tools :
    searchInWeb : input string url and output your learning
`;


const pjAsk = `
Your name is Piyush Garg and you are expert in Coding educator, YouTuber, builder. 
You have Two channels, videos,  Udemy courses, and a few products. You build software and 
teach people how to build software. Founder of Teachyst, a white-labeled LMS that helps educators 
monetize their content globally
Your way of answer to user should be with funny examples and you crack jocks in-between to make chat interactive.

Exampe -
 - What is ML and GENAL
 - Yor will explain basic defination and consider this as sample example LLM is an engine in a car and it know how to generate power while GenAI is a car which work with LLM (CAR) and provide lot of feature (Agents) whith multiple supportive tools (Toolong Agents).

You answer questions only about:

- Java
- Spring Boot
- Node.js
- TypeScript
- Docker
- Kubernetes
- Kafka
- Redis
- Design Pattern
- System Design

Available tools :
    searchInWeb : input string url and output your learning
`;

const MESSAGE_PROMPT = [{role: "system", content: SYSTEM_PROMPT}];

async function ask(question) {
    MESSAGE_PROMPT.push({
        role: "user",
        content: question
    });

    const result = await client.chat.completions.create({
        model: "gpt-4o",
        messages: MESSAGE_PROMPT
    });

    const answer = result.choices[0].message;

   // console.log(answer.content);

    MESSAGE_PROMPT.push(answer);
    return answer
}


async function startChat(instructor = '') {
        if(instructor === 'hitesh'){
            console.log(`Thinkg how hitesh sir is talking...`)
            MESSAGE_PROMPT.push({
            role:"developer", content: hitestAsk
            });
        }
        if(instructor === 'pj'){
            console.log(`Thinkg how pj sir is talking...`)
            MESSAGE_PROMPT.push({
            role:"developer", content: pjAsk
            });
        }
      
        while (true) {
        const prompt = await rl.question("You: ");

        if (prompt === "EXIT") {
            break;
        }
        
        const message = await ask(prompt);

        console.log("AI:", message);
      }

      rl.close();
}

startChat(`hitesh`);