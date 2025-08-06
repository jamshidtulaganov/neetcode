// Given an integer array nums, return all the triplets
// [nums[i], nums[j], nums[k]] where nums[i] + nums[j] + nums[k] == 0, and the indices i, j and k are all distinct.
// The output should not contain any duplicate triplets. You may return the output and the triplets in any order.

function threeSum(nums) {
	let res = [];
	nums.sort((a, b) => a - b);

	for (let i = 0; i < nums.length - 2; i++) {
		// Skip duplicate values for i
		if (i > 0 && nums[i] === nums[i - 1]) continue;

		if (nums[i] > 0) break; // Early termination

		let j = i + 1;
		let k = nums.length - 1;
		let target = -nums[i];

		while (j < k) {
			let sum = nums[j] + nums[k];

			if (sum === target) {
				res.push([nums[i], nums[j], nums[k]]);

				// Skip duplicates for j and k
				while (j < k && nums[j] === nums[j + 1]) j++;
				while (j < k && nums[k] === nums[k - 1]) k--;

				// Move both pointers
				j++;
				k--;
			} else if (sum > target) {
				k--;
			} else {
				j++;
			}
		}
	}

	return res;
}

nums = [0, 0, 0, 0];

console.log(threeSum(nums));

// Output: [
// 	[-1, -1, 2],
// 	[-1, 0, 1],
// ];
