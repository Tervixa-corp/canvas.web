// Canvas recommendation for website work, not a universal benchmark ranking.
// Only connected, checked providers are offered. OpenRouter routes are strictly zero-price.
export const aiRoutingReview={date:'2026-10-12',basis:'Sequential reply checks and complete synthetic website drafts; temporary capacity is not a permanent failure'};
const recommendedOrder=["qwen38","groq-gpt-120b","gpt-oss-120b","cf-nemotron-super","gemini-flash38","glm-flash","qwen-coder","cf-gemma26","gemini-lite35","or-north-code","llama-70b","mistral-small","qwen3","gemini-lite31","groq-gpt-20b","gpt-oss-20b","or-apodex-mini","or-dots-note","or-gemma31","or-gemma26","llama-fp8"];
const modelCatalogue = [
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
 {key:'or-gemma31',automatic:false,provider:'openrouter',id:'google/gemma-4-31b-it:free',name:'Gemma 4 31B · OpenRouter',description:'Temporarily upstream rate-limited during checks; retry or choose another model',maxOutputTokens:10000},
 {key:'or-inkling-small',provider:'openrouter',id:'thinkingmachines/inkling-small:free',name:'Inkling Small · OpenRouter',description:'Compact coding model with large context',maxOutputTokens:10000},
 {key:'or-laguna-xs',provider:'openrouter',id:'poolside/laguna-xs-2.1:free',name:'Laguna XS 2.1 · OpenRouter',description:'Smaller coding model · free route may expire',maxOutputTokens:10000},
 {key:'or-nemotron-lightning',provider:'openrouter',id:'nvidia/nemotron-3.5-lightning:free',name:'Nemotron 3.5 Lightning · OpenRouter',description:'Fast general reasoning and coding',maxOutputTokens:10000},
 {key:'or-gemma26',automatic:false,provider:'openrouter',id:'google/gemma-4-26b-a4b-it:free',name:'Gemma 4 26B A4B · OpenRouter',description:'Upstream rate-limited during checks; Cloudflare alternative available',maxOutputTokens:10000},
 {key:'or-apodex-mini',provider:'openrouter',id:'apodex/apodex-1.1-mini:free',name:'Apodex 1.1 Mini · OpenRouter',description:'Compact reasoning and code generation',maxOutputTokens:10000},
 {key:'or-dots-note',automatic:false,provider:'openrouter',id:'dots-studio/dots-3-note-preview:free',name:'Dots3 Note Preview · OpenRouter',description:'Reply check passed, full drafts timed out · manual option only',maxOutputTokens:10000},
 {key:'or-nemotron-omni',provider:'openrouter',id:'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free',name:'Nemotron 3 Nano Omni · OpenRouter',description:'Smaller reasoning model for general pages',maxOutputTokens:10000},
 {key:'or-lfm',provider:'openrouter',id:'liquid/lfm-2.5-2.6b:free',name:'LFM2.5 2.6B · OpenRouter',description:'Lightweight fallback for simple pages',maxOutputTokens:8192},
 {key:'cf-nemotron-super',id:'@cf/nvidia/nemotron-3-120b-a12b',name:'Nemotron 3 Super · Cloudflare',description:'Reasoning and website coding · complete draft checked',parameters:{max_tokens:10000,temperature:.45,chat_template_kwargs:{enable_thinking:true,low_effort:true,force_nonempty_content:true}}},
 {key:'cf-gemma26',id:'@cf/google/gemma-4-26b-a4b-it',name:'Gemma 4 26B · Cloudflare',description:'Large-context website work · complete draft checked',parameters:{max_completion_tokens:10000,temperature:.45,chat_template_kwargs:{enable_thinking:false}}},
 {key:'gemini-flash38',provider:'gemini',id:'gemini-3.8-flash',name:'Gemini 3.8 Flash · Google',description:'Software engineering · busy during draft checks, automatic fallback available',maxOutputTokens:10000,reasoningEffort:'low'},
 {key:'gemini-lite35',provider:'gemini',id:'gemini-3.5-flash-lite',name:'Gemini 3.5 Flash-Lite · Google',description:'Efficient page creation and lighter edits',maxOutputTokens:10000,reasoningEffort:'low'},
 {key:'gemini-lite31',provider:'gemini',id:'gemini-3.1-flash-lite',name:'Gemini 3.1 Flash-Lite · Google',description:'Smaller Google option for straightforward pages',maxOutputTokens:10000,reasoningEffort:'low'},
 {key:'gemini-lite25',provider:'gemini',id:'gemini-2.5-flash-lite',name:'Gemini 2.5 Flash-Lite · Google',description:'Legacy lightweight fallback, when still available',maxOutputTokens:10000,reasoningEffort:'none'}
];
// Paused routes preserve historical names without repeatedly failing customer requests.
export const pausedAiModels={
 "or-nemotron-ultra": "Requires allowing training on the free OpenRouter route",
 "or-laguna-s": "Requires allowing training on the free OpenRouter route",
 "or-nemotron-super": "Use the checked Cloudflare route instead",
 "or-laguna-xs": "Requires allowing training on the free OpenRouter route",
 "or-nemotron-lightning": "Requires allowing training on the free OpenRouter route",
 "or-nemotron-omni": "Requires allowing training on the free OpenRouter route",
 "or-lfm": "Requires allowing training on the free OpenRouter route",
 "or-inkling": "Provider rejected the Canvas integration, including a tool-enabled request",
 "or-inkling-small": "Provider rejected the Canvas integration, including a tool-enabled request",
 "gemini-lite25": "Google restricts this model to existing users; this account is ineligible"
};
export const aiModels=modelCatalogue.filter(model=>!pausedAiModels[model.key]).sort((a,b)=>recommendedOrder.indexOf(a.key)-recommendedOrder.indexOf(b.key));
export const validAiModel = key => key === 'auto' || aiModels.some(model=>model.key===key);
export const aiModelName = key => key==='auto'?'Automatic':modelCatalogue.find(model=>model.key===key)?.name||'Canvas AI';
export const cloudflareModelKeys=aiModels.filter(model=>!model.provider||model.provider==='cloudflare').map(model=>model.key);
export const availableAiModels=(keys=cloudflareModelKeys)=>aiModels.filter(model=>keys.includes(model.key));
export function aiModelRoute(key='auto',keys=cloudflareModelKeys) {
 const available=availableAiModels(keys),chosen=available.find(model=>model.key===key),models=available.filter(model=>model.automatic!==false);
 // The worker caps actual inference attempts at three, while skipping exhausted providers.
 return chosen?[chosen,...models.filter(model=>model.key!==chosen.key)]:models;
}
