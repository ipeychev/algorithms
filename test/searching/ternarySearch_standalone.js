
'use strict';

var assert = require('chai').assert;

var iterativeSearch = require('../../src/searching/ternary search/iteratively/ternarysearch.js');
var recursiveSearch = require('../../src/searching/ternary search/recursively/ternarysearch.js');

var arr = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];

assert.equal(iterativeSearch(arr, 'c'), 2);
assert.equal(iterativeSearch(arr, 'j'), 9);
assert.equal(iterativeSearch(arr, 'z'), -1);

assert.equal(recursiveSearch(arr, 'c', 0, arr.length - 1), 2);
assert.equal(recursiveSearch(arr, 'j', 0, arr.length - 1), 9);
assert.equal(recursiveSearch(arr, 'z', 0, arr.length - 1), -1);

console.log('All tests passed!');
