import { describe, expect, test } from 'bun:test';
import { camelize, normalizeSearchId, parseSearchId, tmdbImageUrl } from './utils.ts';

describe('camelize', () => {
	test('converts snake_case keys recursively', () => {
		expect(camelize({ poster_path: '/a.jpg', nested_key: [{ air_date: '2020-01-01' }] })).toEqual({
			posterPath: '/a.jpg',
			nestedKey: [{ airDate: '2020-01-01' }]
		});
	});

	test('leaves primitives unchanged', () => {
		expect(camelize('poster_path')).toBe('poster_path');
		expect(camelize(null)).toBeNull();
	});
});

describe('search ids', () => {
	test('parses up to two media references', () => {
		expect(parseSearchId('m123t456')).toEqual({
			first: { type: 'm', id: '123' },
			second: { type: 't', id: '456' }
		});
	});

	test('normalizes order independent of input', () => {
		expect(normalizeSearchId('t456', 'm123')).toBe('m123t456');
	});
});

describe('tmdbImageUrl', () => {
	test('returns undefined without a path', () => {
		expect(tmdbImageUrl(null)).toBeUndefined();
	});

	test('builds a sized image url', () => {
		expect(tmdbImageUrl('/poster.jpg', 300)).toBe('https://image.tmdb.org/t/p/w300/poster.jpg');
	});
});
