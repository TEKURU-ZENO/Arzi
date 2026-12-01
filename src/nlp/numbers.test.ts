import {describe,it,expect} from 'vitest';
import {isUnknown,parseDigits} from './numbers';
describe('parseDigits',()=>{
 it('parses mixed English digits and number words',()=>expect(parseDigits('PPO four five seven two')).toBe('4572'));
 it('parses Hindi digits and number words',()=>expect(parseDigits('ek do तीन चार')).toBe('1234'));
 it('parses Tamil script and transliteration',()=>expect(parseDigits('onnu இரண்டு மூன்று onbadhu')).toBe('1239'));
 it('supports zero and double',()=>expect(parseDigits('double 4 shunya')).toBe('440'));
 it('recognizes do not know in supported languages',()=>{expect(isUnknown('pata nahi')).toBe(true);expect(isUnknown('தெரியாது')).toBe(true);expect(isUnknown("don't know")).toBe(true)});
});
