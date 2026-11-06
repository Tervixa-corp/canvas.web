import React from 'react';
import {motion,useReducedMotion} from 'framer-motion';

const graphemes=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
const reveal={
  start:{opacity:.69,filter:'blur(4px)',y:'.23em'},
  end:index=>({opacity:1,filter:'blur(0px)',y:0,transition:{duration:.41,delay:Math.min(index,30)*.012,ease:[.2,.67,.25,1]}})
};

// Keep whole words together and preserve any existing emphasis and line breaks.
export function RevealTitle({as:Heading='h2',id,label,children,splitFocus=false}){
  const reduced=useReducedMotion();
  let index=0;
  const total=Math.max(1,[...(label||'').replace(/\s+/gu,'')].length-1);
  function split(nodes){
    return React.Children.map(nodes,node=>{
      if(typeof node==='string') return node.split(/(\s+)/u).map((word,key)=>{
        if(!word.trim())return word;
        const letters=graphemes?[...graphemes.segment(word)].map(item=>item.segment):[...word];
        return <span className="tx-type-word" key={key}>{letters.map((letter,i)=>{const order=index++;return <motion.span className="tx-letter" key={i} custom={order} style={splitFocus?{'--type-letter':order/total}:undefined} variants={reveal}>{letter}</motion.span>;})}</span>;
      });
      if(React.isValidElement(node)&&node.props.children) return React.cloneElement(node,undefined,split(node.props.children));
      return node;
    });
  }
  const Title=Heading==='h1'?motion.h1:motion.h2;
  if(reduced)return <Heading id={id} data-tx-reveal="" aria-label={label}>{children}</Heading>;
  return <Title id={id} data-tx-reveal="" aria-label={label} initial="start" whileInView="end" viewport={{once:true,amount:.28}}><span aria-hidden="true">{split(children)}</span></Title>;
}
