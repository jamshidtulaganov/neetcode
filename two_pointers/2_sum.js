// Given an array of integers numbers that is sorted in non-decreasing order.

// Return the indices(1 - indexed) of two numbers, [index1, index2],
// such that they add up to a given target number target and index1 < index2.Note that index1 and index2 cannot be equal,
// therefore you may not use the same element twice.

// There will always be exactly one valid solution.

// Your solution must use
// O
// (
// 1
// )
// O(1) additional space.

// Input: numbers = [1,2,3,4], target = 3
// Output: [1,2]

// target = numbers[index1] + numbers[index2] -> numbers[index2] = target - numbers[index1]
// index1 -> 0 we have value
// collect if the value not found

// cache = {} -> target - numbers[index1] as key value -> index

function twoSum(numbers, target) {
	const cache = {};

	let left = 0;
	let right = numbers.length - 1;

	while (left < right) {
		// numbers[left] + numbers[right] === target
		if (numbers[left] + numbers[right] === target) {
			return [++left, ++right];
		} else if (numbers[left] + numbers[right] > target) {
			right--;
		} else {
			left++;
		}
	}
}

const res = twoSum([1, 2, 3, 4], 3);
console.log(res);
