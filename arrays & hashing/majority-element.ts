/*
Given an array nums of size n, return the majority element.

The majority element is the element that appears more than ⌊n / 2⌋ times. You may assume that the majority element always exists in the array.

Example 1:
    Input: nums = [3,2,3]
    Output: 3

Example 2:
    Input: nums = [2,2,1,1,1,2,2]
    Output: 2
 
Constraints:
    n == nums.length
    1 <= n <= 5 * 104
    -109 <= nums[i] <= 109
The input is generated such that a majority element will exist in the array.
*/

// Hash Map Method
function majorityElement(nums: number[]): number {
  const myMap = new Map();

  for (let i = 0; i < nums.length; i++) {
    if (myMap.has(nums[i])) {
      myMap.set(nums[i], myMap.get(nums[i]) + 1);
    } else {
      myMap.set(nums[i], 1);
    }
  }

  //   This doesn't works on leetcode
  //   const iterator = myMap.entries();
  //   const mjElement = iterator.find(([a, b]) => b > nums.length / 2);

  //   return mjElement?.[0];

  //   This works on leetcode
  let majorityElementNum = 0;

  for (const [k, v] of myMap.entries()) {
    if (v > nums.length / 2) {
      majorityElementNum = k;
      break;
    }
  }

  return majorityElementNum;
}

// Code Run
console.log(majorityElement([3, 2, 3]));
console.log(majorityElement([2, 2, 1, 1, 1, 2, 2]));
