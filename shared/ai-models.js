// Canvas recommendation for website work, not a universal benchmark ranking.
// Cloudflare uses its free allowance. Groq entries require the owner's verified Free-plan connection.
export const aiModels = [
 {key:'groq-gpt-120b',provider:'groq',id:'openai/gpt-oss-120b',name:'GPT-OSS 120B · Groq',description:'Fast reasoning · separate Groq free allowance',freeTokenBudget:7500,maxOutputTokens:5000},
 {key:'gpt-oss-120b',id:'@cf/openai/gpt-oss-120b',name:'GPT-OSS 120B',description:'Recommended · complex briefs and reasoning',parameters:{max_tokens:10000,temperature:.45}},
 {key:'qwen38',id:'@cf/qwen/qwen3.8-27b',name:'Qwen3.8 27B',description:'Detailed coding and large project context',parameters:{max_completion_tokens:10000,temperature:.45,reasoning_effort:'low',chat_template_kwargs:{enable_thinking:false}}},
 {key:'glm-flash',id:'@cf/zai-org/glm-4.7-flash',name:'GLM 4.7 Flash',description:'Coding and instruction following',parameters:{max_completion_tokens:10000,temperature:.45,chat_template_kwargs:{enable_thinking:false}}},
 {key:'qwen-coder',id:'@cf/qwen/qwen2.5-coder-32b-instruct',name:'Qwen2.5 Coder 32B',description:'Focused website coding and precise edits',parameters:{max_tokens:9000,temperature:.45}},
 {key:'llama-70b',id:'@cf/meta/llama-3.3-70b-instruct-fp8-fast',name:'Llama 3.3 70B',description:'General instructions and page copy',parameters:{max_tokens:9000,temperature:.45}},
 {key:'mistral-small',id:'@cf/mistralai/mistral-small-3.1-24b-instruct',name:'Mistral Small 3.1',description:'Balanced layout, copy and coding',parameters:{max_tokens:9000,temperature:.45}},
 {key:'qwen3',id:'@cf/qwen/qwen3-30b-a3b-fp8',name:'Qwen3 30B',description:'Multilingual briefs and general coding',parameters:{max_tokens:9000,temperature:.45}},
 {key:'groq-gpt-20b',provider:'groq',id:'openai/gpt-oss-20b',name:'GPT-OSS 20B · Groq',description:'Fast smaller model · separate Groq free allowance',freeTokenBudget:7500,maxOutputTokens:5000},
 {key:'gpt-oss-20b',id:'@cf/openai/gpt-oss-20b',name:'GPT-OSS 20B',description:'Smaller reasoning model for simple projects',parameters:{max_tokens:9000,temperature:.45}},
 {key:'llama-fp8',id:'@cf/meta/llama-3.1-8b-instruct-fp8',name:'Llama 3.1 8B',description:'Lightweight option for straightforward pages',parameters:{max_tokens:8000,temperature:.45}}
];
export const validAiModel = key => key === 'auto' || aiModels.some(model=>model.key===key);
export const aiModelName = key => key==='auto'?'Automatic':aiModels.find(model=>model.key===key)?.name||'Canvas AI';
export const cloudflareModelKeys=aiModels.filter(model=>model.provider!=='groq').map(model=>model.key);
export const availableAiModels=(keys=cloudflareModelKeys)=>aiModels.filter(model=>keys.includes(model.key));
export function aiModelRoute(key='auto',keys=cloudflareModelKeys) {
 const models=availableAiModels(keys),chosen=models.find(model=>model.key===key);
 // The worker caps actual inference attempts at three, while skipping exhausted providers.
 return chosen?[chosen,...models.filter(model=>model.key!==chosen.key)]:models;
}
