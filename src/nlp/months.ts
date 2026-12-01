import {parseDigits} from './numbers';
const groups:Record<string,string[]>={
 January:['january','jan','janvari','जनवरी','ஜனவரி'],
 February:['february','feb','farvari','फ़रवरी','फरवरी','பிப்ரவரி'],
 March:['march','mar','maarch','मार्च','மார்ச்'],
 April:['april','apr','अप्रैल','ஏப்ரல்'],
 May:['may','मई','மே'],
 June:['june','jun','जून','ஜூன்'],
 July:['july','jul','julai','julai','जुलाई','ஜூலை'],
 August:['august','aug','agast','अगस्त','ஆகஸ்ட்'],
 September:['september','sep','sept','sitambar','सितंबर','सितम्बर','செப்டம்பர்'],
 October:['october','oct','aktubar','अक्टूबर','அக்டूबर','அக்டோபர்'],
 November:['november','nov','navambar','नवंबर','नवम्बर','நவம்பர்'],
 December:['december','dec','disambar','दिसंबर','दिसम्बर','டிசம்பர்']
};
const monthEntries=Object.entries(groups).flatMap(([month,names])=>names.map(name=>[name,month] as const)).sort((a,b)=>b[0].length-a[0].length);
export function parseMonth(input:string,now=new Date()):string|null{
 const normalized=input.toLocaleLowerCase();
 let latest:{month:string;position:number;length:number}|null=null;
 for(const [name,month] of monthEntries){let position=-1;if(/^[a-z]+$/.test(name)){const pattern=new RegExp(`(^|[^a-z])(${name})(?=$|[^a-z])`,'ig');let match:RegExpExecArray|null;while((match=pattern.exec(normalized))!==null)position=match.index+match[1].length}else position=normalized.lastIndexOf(name);if(position>=0&&(!latest||position>latest.position||(position===latest.position&&name.length>latest.length)))latest={month,position,length:name.length}}
 if(latest)return latest.month;
 const relative=normalized.match(/([\p{L}\p{M}\d]+)\s*(?:months?|month|mahine|mahina|mahino|महीने|महीना|மாதம்|மாதங்கள்)/u);
 if(relative){const count=Number(relative[1])||Number(parseDigits(relative[1]));if(count>0&&count<121){const date=new Date(now);date.setDate(1);date.setMonth(date.getMonth()-count);return date.toLocaleString('en-US',{month:'long'})+' '+date.getFullYear()}}
 return null;
}
