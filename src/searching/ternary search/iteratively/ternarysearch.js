
'use strict';

var ternarySearch = function(arr, value) {
	var l = 0;
	var	r = arr.length - 1;

	while (l <= r) {
		var mid1 = l + Math.floor((r - l) / 3);
		var mid2 = r - Math.floor((r - l) / 3);

		if (arr[mid1] === value) {
			return mid1;
		}

		if (arr[mid2] === value) {
			return mid2;
		}

		if (value < arr[mid1]) {
			r = mid1 - 1;
		}
		else if (value > arr[mid2]) {
			l = mid2 + 1;
		}
		else {
			l = mid1 + 1;
			r = mid2 - 1;
		}
	}

	return -1;
};

if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
	module.exports = ternarySearch;
}
