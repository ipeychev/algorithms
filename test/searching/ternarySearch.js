
'use strict';

var assert = require('chai').assert;
var fs = require('fs');

describe('Ternary Search', function() {
	it('should search iteratively', function() {
		var ternarySearch = require('../../src/searching/ternary search/iteratively/ternarysearch.js');
		var arr = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
		assert.equal(ternarySearch(arr, 'c'), 2);
		assert.equal(ternarySearch(arr, 'j'), 9);
		assert.equal(ternarySearch(arr, 'z'), -1);
	});

	it('should search recursively', function() {
		var ternarySearch = require('../../src/searching/ternary search/recursively/ternarysearch.js');
		var arr = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
		assert.equal(ternarySearch(arr, 'c', 0, arr.length - 1), 2);
		assert.equal(ternarySearch(arr, 'j', 0, arr.length - 1), 9);
		assert.equal(ternarySearch(arr, 'z', 0, arr.length - 1), -1);
	});
});
