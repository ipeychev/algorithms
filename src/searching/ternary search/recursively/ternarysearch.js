
'use strict';

var ternarySearch = function(arr, value, l, r) {
	if (l > r) {
		return -1;
	}

	var mid1 = l + Math.floor((r - l) / 3);
	var mid2 = r - Math.floor((r - l) / 3);

	if (arr[mid1] === value) {
		return mid1;
	}

	if (arr[mid2] === value) {
		return mid2;
	}

	if (value < arr[mid1]) {
		return ternarySearch(arr, value, l, mid1 - 1);
	}
	else if (value > arr[mid2]) {
		return ternarySearch(arr, value, mid2 + 1, r);
	}
	else {
		return ternarySearch(arr, value, mid1 + 1, mid2 - 1);
	}
};

if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
	module.exports = ternarySearch;
}
