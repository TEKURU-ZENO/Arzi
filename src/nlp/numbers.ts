const aliases:Record<string,string>={
 zero:'0',shunya:'0',shoonya:'0',शून्य:'0',சுழியம்:'0',பூஜ்யம்:'0',poojiyam:'0',
 one:'1',ek:'1',एक:'1',ஒன்று:'1',onnu:'1',ondru:'1',
 two:'2',do:'2',dho:'2',दो:'2',இரண்டு:'2',irandu:'2',rendu:'2',
 three:'3',teen:'3',तीन:'3',மூன்று:'3',moondru:'3',moonru:'3',
 four:'4',char:'4',chaar:'4',चार:'4',நான்கு:'4',naangu:'4',naalu:'4',
 five:'5',paanch:'5',panch:'5',पांच:'5',पाँच:'5',ஐந்து:'5',ainthu:'5',anju:'5',
 six:'6',chhah:'6',chhe:'6',छह:'6',छः:'6',ஆறு:'6',aaru:'6',
 seven:'7',saat:'7',सात:'7',ஏழு:'7',ezhu:'7',
 eight:'8',aath:'8',आठ:'8',எட்டு:'8',ettu:'8',
 nine:'9',nau:'9',नौ:'9',ஒன்பது:'9',onbadhu:'9',ombadhu:'9'
};
export function parseDigits(input:string):string{
 const tokens=input.toLocaleLowerCase().match(/[0-9]+|[\p{L}\p{M}]+/gu)||[];let result='';let double=false;
 for(const token of tokens){if(token==='double'||token==='dabal'){double=true;continue}const digit=aliases[token];if(digit){result+=double?digit+digit:digit;double=false}else if(/^\d+$/.test(token)){result+=double?token+token:token;double=false}}
 return result;
}
export function isUnknown(input:string){return /pata nahi|pata nahin|don't know|dont know|theriyadhu|theriyathu|தெரியாது|தெரியல|पता नहीं|नहीं मालूम|मालूम नहीं/i.test(input)}
