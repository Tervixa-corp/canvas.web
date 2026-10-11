// Server and interface use the same allowlist; provider names never come from user input.
export const aiModels = [
 {key:'qwen-coder',id:'@cf/qwen/qwen2.5-coder-32b-instruct',name:'Qwen Coder',description:'Coding focused · default',parameters:{max_tokens:6500,temperature:0.55}},
 {key:'glm-flash',id:'@cf/zai-org/glm-4.7-flash',name:'GLM 4.7 Flash',description:'General coding & instruction following',parameters:{max_completion_tokens:6500,temperature:0.55,chat_template_kwargs:{enable_thinking:false}}},
 {key:'llama-fp8',id:'@cf/meta/llama-3.1-8b-instruct-fp8',name:'Llama 3.1 FP8',description:'Compact general model',parameters:{max_tokens:6500,temperature:0.55}},
 {key:'qwen3',id:'@cf/qwen/qwen3-30b-a3b-fp8',name:'Qwen3 30B',description:'Additional multilingual model',parameters:{max_tokens:6500,temperature:0.55}}
];
export const validAiModel = key => key === 'auto' || aiModels.some(model=>model.key===key);
export const aiModelName = key => key==='auto'?'Automatic':aiModels.find(model=>model.key===key)?.name||'Canvas AI';
export function aiModelRoute(key='auto') {
 const defaults=aiModels.slice(0,3);
 const chosen=aiModels.find(model=>model.key===key);
 return (chosen?[chosen,...defaults.filter(model=>model.key!==chosen.key)]:defaults).slice(0,3);
}
