import {describe,it,expect} from 'vitest';
import {parseMonth} from './months';
describe('parseMonth',()=>{
 it('parses English, Hindi, Tamil scripts and transliteration',()=>{expect(parseMonth('since July')).toBe('July');expect(parseMonth('जनवरी से')).toBe('January');expect(parseMonth('ஜூலை')).toBe('July');expect(parseMonth('disambar')).toBe('December')});
 it('uses the corrected month when a correction contains the old and new month',()=>expect(parseMonth('not June, it stopped in July')).toBe('July'));
 it('does not mistake a month abbreviation inside another word for a month',()=>expect(parseMonth('maybe it stopped recently')).toBeNull());
 it('computes spoken relative month counts',()=>{const now=new Date(2026,11,1);expect(parseMonth('teen mahine se',now)).toBe('September 2026');expect(parseMonth('மூன்று மாதம்',now)).toBe('September 2026')});
 it('returns null when no month is present',()=>expect(parseMonth('hello there')).toBeNull());
});
