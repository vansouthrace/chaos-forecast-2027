// The 2027 Chaos Forecast Open
// Writes one forecast line (<=140 chars) to /output/entry.txt.
//
// Picked from 7 drafted candidates, judged against the strongest visible
// entries (grocery exchange rates at the till, the food-bank line passing
// the shuttered bank, "The Nurse's Pension: 412,000 Gone in a Year", "Rent
// Costs More Than My Salary"). This one wins as one concrete scene with a
// believable mechanism - a rent text every Monday that outruns the paycheque
// by Friday - instead of restating the grocery-price angle.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "2027: your landlord texts a new rent every Monday; by Friday the flat costs more than the job that pays for it.";
const MAX = 140;

const len = [...LINE].length;
if (len < 1 || len > MAX) throw new Error(`line is ${len} chars, must be 1-${MAX}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${len}-char forecast to entry.txt`);
