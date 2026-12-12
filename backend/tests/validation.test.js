import {describe,it,expect} from 'vitest';
const validTickets=(n)=>Number.isInteger(Number(n))&&Number(n)>=1;
describe('ticket request rules',()=>{it('accepts a positive whole number',()=>{expect(validTickets(1)).toBe(true);expect(validTickets(12)).toBe(true);});it('rejects zero, negatives and fractions',()=>{expect(validTickets(0)).toBe(false);expect(validTickets(-1)).toBe(false);expect(validTickets(1.5)).toBe(false);});});
