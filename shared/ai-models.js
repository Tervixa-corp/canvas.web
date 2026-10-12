// Canvas recommendation for website work, not a universal benchmark ranking.
// Only connected, checked providers are offered. OpenRouter routes are strictly zero-price.
export const aiRoutingReview={date:'2026-10-12',basis:'Website coding, full-draft context and independent free-provider fallbacks'};
const recommendedOrder=['gemini-flash38','or-nemotron-ultra','qwen38','groq-gpt-120b','or-laguna-s','or-inkling','gpt-oss-120b','or-north-code','glm-flash','qwen-coder','or-nemotron-super','or-gemma31','gemini-lite35','llama-70b','mistral-small','or-inkling-small','or-laguna-xs','qwen3','or-nemotron-lightning','or-gemma26','gemini-lite31','groq-gpt-20b','gpt-oss-20b','or-apodex-mini','or-dots-note','or-nemotron-omni','gemini-lite25','llama-fp8','or-lfm'];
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
 {key:'llama-fp8',id:'@cf/meta/llama-3.1-8b-instruct-fp8',name:'Llama 3.1 8B',description:'Lightweight option for straightforward pages',parameters:{max_tokens:8000,temperature:.45}},
 {key:'or-nemotron-ultra',provider:'openrouter',id:'nvidia/nemotron-3-ultra-550b-a55b:free',name:'Nemotron 3 Ultra · OpenRouter',description:'Large reasoning model for detailed website briefs',maxOutputTokens:10000},
 {key:'or-inkling',provider:'openrouter',id:'thinkingmachines/inkling:free',name:'Inkling · OpenRouter',description:'Large-context coding and instruction following',maxOutputTokens:10000},
 {key:'or-laguna-s',provider:'openrouter',id:'poolside/laguna-s-2.1:free',name:'Laguna S 2.1 · OpenRouter',description:'Specialised coding · free route may expire',maxOutputTokens:10000},
 {key:'or-north-code',provider:'openrouter',id:'cohere/north-mini-code:free',name:'North Mini Code · OpenRouter',description:'Focused coding and website edits',maxOutputTokens:10000},
 {key:'or-nemotron-super',provider:'openrouter',id:'nvidia/nemotron-3-super-120b-a12b:free',name:'Nemotron 3 Super · OpenRouter',description:'Reasoning, planning and general coding',maxOutputTokens:10000},
 {key:'or-gemma31',provider:'openrouter',id:'google/gemma-4-31b-it:free',name:'Gemma 4 31B · OpenRouter',description:'General coding, copy and multilingual briefs',maxOutputTokens:10000},
 {key:'or-inkling-small',provider:'openrouter',id:'thinkingmachines/inkling-small:free',name:'Inkling Small · OpenRouter',description:'Compact coding model with large context',maxOutputTokens:10000},
 {key:'or-laguna-xs',provider:'openrouter',id:'poolside/laguna-xs-2.1:free',name:'Laguna XS 2.1 · OpenRouter',description:'Smaller coding model · free route may expire',maxOutputTokens:10000},
 {key:'or-nemotron-lightning',provider:'openrouter',id:'nvidia/nemotron-3.5-lightning:free',name:'Nemotron 3.5 Lightning · OpenRouter',description:'Fast general reasoning and coding',maxOutputTokens:10000},
 {key:'or-gemma26',provider:'openrouter',id:'google/gemma-4-26b-a4b-it:free',name:'Gemma 4 26B A4B · OpenRouter',description:'Efficient general website work',maxOutputTokens:10000},
 {key:'or-apodex-mini',provider:'openrouter',id:'apodex/apodex-1.1-mini:free',name:'Apodex 1.1 Mini · OpenRouter',description:'Compact reasoning and code generation',maxOutputTokens:10000},
 {key:'or-dots-note',provider:'openrouter',id:'dots-studio/dots-3-note-preview:free',name:'Dots3 Note Preview · OpenRouter',description:'Long-context preview · availability can change',maxOutputTokens:10000},
 {key:'or-nemotron-omni',provider:'openrouter',id:'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free',name:'Nemotron 3 Nano Omni · OpenRouter',description:'Smaller reasoning model for general pages',maxOutputTokens:10000},
 {key:'or-lfm',provider:'openrouter',id:'liquid/lfm-2.5-2.6b:free',name:'LFM2.5 2.6B · OpenRouter',description:'Lightweight fallback for simple pages',maxOutputTokens:8192},
 {key:'gemini-flash38',provider:'gemini',id:'gemini-3.8-flash',name:'Gemini 3.8 Flash · Google',description:'Recommended when connected · software engineering and full-draft edits',maxOutputTokens:10000,reasoningEffort:'low'},
 {key:'gemini-lite35',provider:'gemini',id:'gemini-3.5-flash-lite',name:'Gemini 3.5 Flash-Lite · Google',description:'Efficient page creation and lighter edits',maxOutputTokens:10000,reasoningEffort:'low'},
 {key:'gemini-lite31',provider:'gemini',id:'gemini-3.1-flash-lite',name:'Gemini 3.1 Flash-Lite · Google',description:'Smaller Google option for straightforward pages',maxOutputTokens:10000,reasoningEffort:'low'},
 {key:'gemini-lite25',provider:'gemini',id:'gemini-2.5-flash-lite',name:'Gemini 2.5 Flash-Lite · Google',description:'Legacy lightweight fallback, when still available',maxOutputTokens:10000,reasoningEffort:'none'}
].sort((a,b)=>recommendedOrder.indexOf(a.key)-recommendedOrder.indexOf(b.key));
export const validAiModel = key => key === 'auto' || aiModels.some(model=>model.key===key);
export const aiModelName = key => key==='auto'?'Automatic':aiModels.find(model=>model.key===key)?.name||'Canvas AI';
export const cloudflareModelKeys=aiModels.filter(model=>!model.provider||model.provider==='cloudflare').map(model=>model.key);
export const availableAiModels=(keys=cloudflareModelKeys)=>aiModels.filter(model=>keys.includes(model.key));
export function aiModelRoute(key='auto',keys=cloudflareModelKeys) {
 const models=availableAiModels(keys),chosen=models.find(model=>model.key===key);
 // The worker caps actual inference attempts at three, while skipping exhausted providers.
 return chosen?[chosen,...models.filter(model=>model.key!==chosen.key)]:models;
}
