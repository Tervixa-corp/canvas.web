// Public prices and agreed service boundaries. Checkout reads this on the server.
export const humanPlans = [
  {
    id: 'launch', name: 'Launch', price: 4999,
    description: 'A clear, confident first home for your business.',
    features: ['Up to 3 thoughtfully designed pages', 'Mobile-friendly layout', 'Contact form or WhatsApp enquiry', 'Two rounds of agreed revisions', 'Canvas subdomain included'],
    implement: ['Agree a brief, page list and timeline with the customer.', 'Design and build up to 3 responsive pages.', 'Add a contact form or WhatsApp enquiry link.', 'Share demos and complete 2 agreed revision rounds.', 'Launch the approved website on a Canvas subdomain.'],
    restrict: ['Extra pages require a separate quote.', 'Accounts, databases, admin tools and payment integration require a separate quote.', 'A product catalogue or custom application is outside this plan.', 'Ongoing maintenance and domain purchases are separate services.'],
    pages: 3, revisions: 2, backend: false, payments: false
  },
  {
    id: 'signature', name: 'Signature', price: 9999,
    description: 'A website with your own character, in every detail.',
    features: ['Up to 6 pages with custom styling', 'Catalogue, gallery or portfolio', 'Refined motion and interactions', 'Three rounds of agreed revisions', 'Domain connection included'],
    implement: ['Agree a brief, page list, catalogue content and timeline.', 'Design and build up to 6 responsive pages with custom styling.', 'Add the agreed catalogue, gallery or portfolio.', 'Add refined motion and complete 3 revision rounds.', 'Launch on a Canvas subdomain or connect a domain the customer owns.'],
    restrict: ['Extra pages and extra revision rounds require a separate quote.', 'Accounts, databases, admin workflows and online payments require a Connected or custom quote.', 'Domain purchase and registrar renewals are extra.', 'Ongoing care, a redesign and new features are separate.'],
    pages: 6, revisions: 3, backend: false, payments: false
  },
  {
    id: 'studio', name: 'Connected', price: 19999,
    description: 'A working product, with the systems behind it.',
    features: ['Custom web application scope', 'Supabase accounts and database', 'Admin area and client workflows', 'Payment gateway integration', 'Four rounds of agreed revisions'],
    implement: ['Confirm the application scope, workflows, page list and timeline before building.', 'Build responsive pages and the agreed Supabase accounts and database.', 'Implement the agreed admin area and customer workflows.', 'Connect the customer’s eligible payment merchant account.', 'Share demos, complete 4 revision rounds and launch the approved application.'],
    restrict: ['The application must stay within the written brief; unlimited features are not included.', 'Merchant approval, payment gateway fees and provider subscriptions are the customer’s responsibility.', 'Bulk storage, custom servers and unlimited database capacity are not included.', 'Domain purchase, extra revisions and ongoing maintenance need separate agreement.'],
    pages: null, revisions: 4, backend: true, payments: true
  }
];
export const creditPlans = [
  {id:'trial',name:'A little beginning',label:'30-day trial',monthly:0,yearly:0,credits:100,sites:1,features:['100 welcome credits, once','One website in your trial month','At least five AI edits + first publish','Private chat with Hritvik']},
  {id:'pro',name:'Pro',label:'Room to grow',monthly:499,yearly:4990,credits:200,sites:3,features:['200 credits each month','Up to 3 new websites per month','Custom domain connection','Your projects and version history']},
  {id:'ultra',name:'Ultra',label:'More possibilities',monthly:999,yearly:9990,credits:500,sites:10,features:['500 credits each month','Up to 10 new websites per month','Everything in Pro','A larger space for experimenting']}
];
export const carePlans = [
  {id:'care',name:'Care',monthly:699,yearly:6990,updates:1,features:['Routine upkeep and broken-link fixes','One small content update per month','Monitoring and a monthly check-in']},
  {id:'care_plus',name:'Care Plus',monthly:1499,yearly:14990,updates:3,features:['Everything in Care','Up to three small updates per month','Backend and payment-flow upkeep']}
];
export const creditPacks = [{id:'pack_50',credits:50,price:99},{id:'pack_150',credits:150,price:249},{id:'pack_350',credits:350,price:499}];
export function productScope(id,period='once') {
  const build=humanPlans.find(p=>p.id===id);
  if(build)return {...build,kind:'build',period:'once',amount:build.price*100};
  const workspace=creditPlans.find(p=>p.id===id&&id!=='trial');
  if(workspace&&['monthly','yearly'].includes(period))return {...workspace,kind:'workspace',period,amount:workspace[period]*100,implement:[],restrict:['AI workspace credits do not include a human website build or ongoing care.']};
  const pack=creditPacks.find(p=>p.id===id);
  if(pack&&period==='once')return {...pack,name:pack.credits+' credits',kind:'credits',period,amount:pack.price*100,features:[pack.credits+' credits, added once'],implement:[],restrict:['A credit pack does not include a human build or maintenance.']};
  const care=carePlans.find(p=>p.id===id);
  if(care&&['monthly','yearly'].includes(period))return {...care,kind:'care',period,amount:care[period]*100,implement:care.features,restrict:['Only the purchased care period is covered.', 'A redesign, new features and large changes need a separate quote.']};
  return null;
}
