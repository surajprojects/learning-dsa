/*
Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.

Example 1:
    Input: nums = [1,2,3,1]
    Output: true

    Explanation:
        The element 1 occurs at the indices 0 and 3.

Example 2:
    Input: nums = [1,2,3,4]
    Output: false

    Explanation:
        All elements are distinct.

Example 3:
    Input: nums = [1,1,1,3,3,4,3,2,4,2]
    Output: true

Constraints:
    1 <= nums.length <= 105
    -109 <= nums[i] <= 109
*/

// Hash Set Method
function containsDuplicate(nums: number[]): boolean {
  let isContainsDuplicate: boolean = false;
  const mySet = new Set();

  for (let i = 0; i < nums.length; i++) {
    if (mySet.has(nums[i]!) === false) {
      mySet.add(nums[i]!);
    } else if (mySet.has(nums[i]!) === true) {
      isContainsDuplicate = true;
      break;
    }
  }

  return isContainsDuplicate;
}

// Code Run
console.log(containsDuplicate([1, 2, 3, 1]));
console.log(containsDuplicate([1, 2, 3, 4]));
console.log(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2]));
