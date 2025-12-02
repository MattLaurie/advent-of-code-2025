import fs from 'node:fs';
import path from 'node:path';

export function run(inputs: string[], state: number = 50): number {
	let count = 0;
	for (const input of inputs) {
		const direction = input.slice(0, 1);
		const rotation = Number(input.slice(1));
		if (direction === 'L') {
			state = (state - rotation) % 100;
		} else {
			state = (state + rotation) % 100;
		}
		if (state === 0) {
			count++;
		}
	}
	return count;
}

const blah = await fs.promises.readFile(path.resolve(import.meta.dirname, '../data/input.txt'), {encoding: 'utf8'});
const input = blah.split('\n');

const result = run(input, 50);
console.log('Part 1 - result', result);