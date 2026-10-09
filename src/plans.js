export const creditPlans = [
 {id:'trial',name:'A little beginning',label:'30-day trial',monthly:0,yearly:0,credits:100,sites:1,features:['100 welcome credits, once','One website in your trial month','At least five AI edits + first publish','Private chat with Hritvik']},
 {id:'pro',name:'Pro',label:'Room to grow',monthly:499,yearly:4990,credits:200,sites:3,features:['200 credits each month','Up to 3 new websites per month','Custom domain connection','Your projects and version history']},
 {id:'ultra',name:'Ultra',label:'More possibilities',monthly:999,yearly:9990,credits:500,sites:10,features:['500 credits each month','Up to 10 new websites per month','Everything in Pro','A larger space for experimenting']}
];
export const humanPlans = [
 {id:'launch',name:'Launch',price:4999,description:'A clear, confident first home for your business.',features:['Up to 3 thoughtfully designed pages','Mobile-friendly layout','Contact form or WhatsApp enquiry','Two rounds of agreed revisions','Canvas subdomain included']},
 {id:'signature',name:'Signature',price:9999,description:'A website with your own character, in every detail.',features:['Up to 6 pages with custom styling','Catalogue, gallery or portfolio','Refined motion and interactions','Three rounds of agreed revisions','Domain connection included']},
 {id:'studio',name:'Connected',price:19999,description:'A working product, with the systems behind it.',features:['Custom web application scope','Supabase accounts and database','Admin area and client workflows','Payment gateway integration','Four rounds of agreed revisions']}
];
export const carePlans=[{id:'care',name:'Care',monthly:699,yearly:6990,features:['Routine upkeep and broken-link fixes','One small content update per month','Monitoring and a monthly check-in']},{id:'care_plus',name:'Care Plus',monthly:1499,yearly:14990,features:['Everything in Care','Up to three small updates per month','Backend and payment-flow upkeep']}];
export const creditPacks=[{id:'pack_50',credits:50,price:99},{id:'pack_150',credits:150,price:249},{id:'pack_350',credits:350,price:499}];
export const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
export const CREDIT_COST={create:20,edit:10,publish:20,republish:5};
