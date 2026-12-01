import {strings,type Lang} from '../i18n/strings';
import {parseDigits} from '../nlp/numbers';
import {parseMonth} from '../nlp/months';
export type Fields={pensionerName:string|null;ppoNumber:string|null;bankAndBranch:string|null;stoppedSinceMonth:string|null;phoneNumber:string|null};
export const keys: (keyof Fields)[]=['pensionerName','ppoNumber','bankAndBranch','stoppedSinceMonth','phoneNumber'];
export const emptyFields=():Fields=>({pensionerName:null,ppoNumber:null,bankAndBranch:null,stoppedSinceMonth:null,phoneNumber:null});
export function prefillFields(text:string):Fields{
 const fields=emptyFields();fields.stoppedSinceMonth=parseMonth(text);
 const trimNextField=(value:string,bankField=false)=>{const next=bankField?'ppo|phone|mobile|since|from|stopped|pension|ஓய்வூதியம்|தொலைபேசி|எண்|பணம்|பேன்ஷன்|पीपीओ|फोन|मोबाइल|से|बंद|पेंशन':'ppo|phone|mobile|bank|branch|since|from|stopped|pension|ஓய்வூதியம்|தொலைபேசி|எண்|வங்கி|கிளை|பணம்|பேன்ஷன்|पीपीओ|फोन|मोबाइल|बैंक|शाखा|से|बंद|पेंशन';return value.split(/[.,;!?।]/u,1)[0].replace(new RegExp(`(?:^|\\s)(?:(?:and|also|then)\\s+)?(?:my\\s+)?(?:${next})(?:\\s|$).*$`,'iu'),'').trim()};
 const ppoCue=text.match(/ppo|पीपीओ/i);if(ppoCue?.index!==undefined){const tail=text.slice(ppoCue.index+ppoCue[0].length).replace(/^\s*(?:number|no\.?|नंबर|எண்)?\s*/i,'');const value=parseDigits(trimNextField(tail));if(value.length>=4&&value.length<=12)fields.ppoNumber=value}
 const phoneCue=text.match(/phone|mobile|फोन|मोबाइल|தொலைபேசி/i);if(phoneCue?.index!==undefined){const tail=text.slice(phoneCue.index+phoneCue[0].length).replace(/^\s*(?:number|no\.?|नंबर|எண்)?\s*/i,'');const value=parseDigits(trimNextField(tail));if(value.length>=7&&value.length<=15)fields.phoneNumber=value}
 const name=text.match(/(?:my name is|pensioner(?:'s)? name is|नाम है|பெயர்)\s+([^,.;!?।]+)/iu);if(name)fields.pensionerName=trimNextField(name[1]);
 const bank=text.match(/(?:bank(?: and branch)?(?: name)?(?: is)?|branch(?: name)?(?: is)?|बैंक(?: और शाखा)?(?: का नाम)?(?: है)?|शाखा(?: का नाम)?(?: है)?|வங்கி(?: மற்றும் கிளை)?(?: பெயர்)?|கிளை(?: பெயர்)?)\s*[:,-]?\s*([^,.;!?।]+)/iu);if(bank){const value=trimNextField(bank[1],true);if(value.length>1&&!/^(?:वाले|वाला|wale|wala|walo|log|लोग)|बोल|bol|kehte|कहते|ऑफिस|office|jao|जाओ/iu.test(value))fields.bankAndBranch=value}
 return fields;
}
export type State='LANG_SELECT'|'LISTEN_PROBLEM'|'CONFIRM_TYPE'|'ASK_FIELD'|'DRAFT'|'READBACK'|'FINAL_CONFIRM'|'DONE';
export const stateBehavior:Record<State,{says:string;listensFor:string;onYes:string;onNo:string;retry:string}>={
 LANG_SELECT:{says:'langName',listensFor:'language button selection',onYes:'not applicable',onNo:'not applicable',retry:'language buttons stay available'},
 LISTEN_PROBLEM:{says:'greet',listensFor:'free speech problem description',onYes:'classify intent and prefill detectable fields',onNo:'accept any grievance for classification',retry:'short/no-speech/audio-capture: speak noise prompt and listen once more'},
 CONFIRM_TYPE:{says:'confirm or unknown',listensFor:'yes/no confirmation',onYes:'ASK_FIELD at first missing detail',onNo:'return to LISTEN_PROBLEM',retry:'repeat confirmation prompt'},
 ASK_FIELD:{says:'ask[fieldIndex]',listensFor:'one field value or do-not-know',onYes:'confirm number/value or advance after confirmation',onNo:'clear an unconfirmed value and retry that field',retry:'repeat once after silence; offer skip and number keypad after failed attempts'},
 DRAFT:{says:'draft',listensFor:'read letter button',onYes:'READBACK from first paragraph',onNo:'stay in draft',retry:'read button remains available'},
 READBACK:{says:'summaries[paragraphIndex]',listensFor:'yes/no or a field correction',onYes:'advance one paragraph or FINAL_CONFIRM',onNo:'change only a parsed field and repeat current paragraph',retry:'repeat the correction prompt'},
 FINAL_CONFIRM:{says:'final',listensFor:'yes/no confirmation',onYes:'DONE and schedule local follow-up reminder',onNo:'restart READBACK from first paragraph',retry:'repeat final confirmation'},
 DONE:{says:'done',listensFor:'no further speech required',onYes:'stay DONE',onNo:'stay DONE',retry:'PDF and WhatsApp actions remain available'}
};
export type Flow={state:State;lang:Lang|null;fields:Fields;fieldIndex:number;paragraphIndex:number;problem:string;retry:number;confirmed:boolean;awaitingValueConfirm:boolean;confirmedFields:(keyof Fields)[];lowConfidenceFields:(keyof Fields)[]};
export const initialFlow:Flow={state:'LANG_SELECT',lang:null,fields:emptyFields(),fieldIndex:0,paragraphIndex:0,problem:'',retry:0,confirmed:false,awaitingValueConfirm:false,confirmedFields:[],lowConfidenceFields:[]};
export function classify(text:string){return /pension|पेंशन|ஓய்வூதியம்|ppo|retire|ஓய்வூதிய/i.test(text)}
export function affirmative(text:string){return /\b(haan|han|ha|ji|theek|sahi|yes|ok|aamaa|ama|sari|correct)\b|हाँ|हां|जी|ठीक|सही|ஆம்|ஆமாம்|ஆமா|சரி/i.test(text)}
export function negative(text:string){return /\b(nahi|nahin|na|no|galat|illai)\b|नहीं|नही|ना|गलत|இல்லை/i.test(text)}
export function paragraphSummary(lang:Lang,index:number,fields:Fields){const fallback={name:fields.pensionerName||'[not provided]',month:fields.stoppedSinceMonth||'[not provided]',ppo:fields.ppoNumber||'[not provided]',bank:fields.bankAndBranch||'[not provided]',phone:fields.phoneNumber||'[not provided]'};return strings[lang].summaries[index].replace(/\{(name|month|ppo|bank|phone)\}/g,(_,key:string)=>fallback[key as keyof typeof fallback])}
export function detectCorrection(raw:string,index:number,_fields:Fields):Partial<Fields>|null{
 const text=raw.trim();if((index===2||index===4)&&/(name|naam|नाम|பெயர்)/i.test(text)){const marker=/(?:his |her |the )?(?:pensioner )?(?:name(?: is| should be)?|naam(?: hai)?|नाम(?: है)?|பெயர்(?: தான்)?|பெயர் is)\s*[:,=-]?\s*/iu;const match=text.match(marker);const value=(match?text.slice((match.index||0)+match[0].length):text.replace(/^(?:no[, ]*|nahi[, ]*|nahin[, ]*|actually[, ]*|காது[, ]*)/i,'')).replace(/[?.!,।]+$/,'').trim();if(value.length>1)return {pensionerName:value}}const month=parseMonth(text);if(month&&index===2)return {stoppedSinceMonth:month};
 const explicitPhone=/(phone|mobile|number|फोन|मोबाइल|தொலைபேசி|எண்)/i.test(text);const explicitPpo=/ppo|पीपीओ/i.test(text);
 const digits=parseDigits(text);
 if(digits&&(index===3||index===4)){if(explicitPhone||index===4)return {phoneNumber:digits};if(explicitPpo)return {ppoNumber:digits}}
 if(index===3&&/(bank|branch|बैंक|शाखा|வங்கி|கிளை)/i.test(text)){const value=text.replace(/^(?:no|nahi|nahin|actually|இல்லை)[, ]*/i,'').replace(/^(?:bank(?: and branch)?|branch|बैंक|शाखा|வங்கி|கிளை)(?: name| பெயர்)?(?: is| है)?\s*[:,=-]?\s*/i,'').trim();if(value.length>1)return {bankAndBranch:value}}
 if((index===2||index===4)&&/(name|naam|नाम|பெயர்)/i.test(text)){const marker=/(?:his |her |the )?(?:pensioner )?(?:name(?: is| should be)?|naam(?: hai)?|नाम(?: है)?|பெயர்(?: தான்)?|பெயர் is)\s*[:,=-]?\s*/iu;const match=text.match(marker);const value=(match?text.slice((match.index||0)+match[0].length):text.replace(/^(?:no[, ]*|nahi[, ]*|nahin[, ]*|actually[, ]*|கాదు[, ]*)/i,'')).replace(/[?.!,।]+$/,'').trim();if(value.length>1)return {pensionerName:value}}
 return null;
}

