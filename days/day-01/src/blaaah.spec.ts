import {describe, expect, it} from '@jest/globals';

import { run } from './blaaah'

describe('blaaah', () => {
	it('should something', () => {
		const inputs: string[] = [
			'L68',
			'L30',
			'R48',
			'L5',
			'R60',
			'L55',
			'L1',
			'L99',
			'R14',
			'L82'
		];
		expect(run(inputs)).toBe(3);
	})
})