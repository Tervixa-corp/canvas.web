import React from 'react';
import {creditText} from '../shared/ai-usage.js';

export function AiUsageSummary({request:r}){
 if(r.state==='failed')return <>Refunded · 0 credits used</>;
 if(r.state==='pending')return <>Up to {creditText(r.ai_reserved_credits||r.cost)} credits reserved</>;
 if(r.ai_billing_version!=='tokens-v1')return <>{creditText(r.cost)} credits · previous fixed rate</>;
 const u=r.ai_usage;
 return <>{creditText(r.cost)} credits{u?.source==='provider'?<> · {creditText(u.input_tokens)} input / {creditText(u.output_tokens)} output tokens{u.reasoning_tokens>0?' · includes '+creditText(u.reasoning_tokens)+' reasoning tokens':''}</>:<> · usage unavailable, charge waived</>}</>;
}
export function AiCreditRate(){
 return <details className="ai-credit-rate"><summary>How credits are used</summary><p>1 credit per 5,000 input tokens and 1 credit per 2,000 output tokens, rounded up to 0.01 credit. Input includes the brief, instructions and current website. Output includes provider-reported reasoning where present, counted once.</p><p>The shown maximum is reserved while the request runs. Your final charge cannot exceed it. Unused credits return automatically. Failed generations and unsuccessful fallbacks are free. If the provider omits usage counts, the successful draft is saved with no AI charge.</p><p>Canvas has no daily request-count cap. Connected providers still have their own free allowances and rate limits.</p></details>;
}
