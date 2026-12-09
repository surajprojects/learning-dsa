/*
You are given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.

Example 1:
  Input: nums = [2,7,11,15], target = 9
  Output: [0,1]
  
  Explanation:
      The sum of nums[0] and nums[1] is 2 + 7 = 9, which equals the target. Therefore, the indices [0, 1] are returned.

Example 2:
  Input: nums = [3,2,4], target = 6
  Output: [1,2]

  Explanation:
      The sum of nums[1] and nums[2] is 2 + 4 = 6, which equals the target. Therefore, the indices [1, 2] are returned.

Example 3:
  Input: nums = [3,3], target = 6
  Output: [0,1]

  Explanation:
      The sum of nums[0] and nums[1] is 3 + 3 = 6, which equals the target. Therefore, the indices [0, 1] are returned.

Constraints:
    2 <= nums.length <= 10^4
    -10^9 <= nums[i] <= 10^9
    -10^9 <= target <= 10^9
    Only one valid answer exists.
*/

// Brute Force Method
function twoSum1(nums: number[], target: number): number[] {
  let a = -1;
  let b = -1;

  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i]! + nums[j]! === target) {
        a = i;
        b = j;
        break;
      }
    }
  }

  if ((a || b) === -1) {
    return [];
  } else {
    return [a, b];
  }
}

// Hash Map Method
function twoSum2(nums: number[], target: number): number[] {
  /*
  Problem 1: Using an array as a hash map

  This can work for positive integers, but it's not a good approach because:
    - Negative numbers can cause problems.
    - Large numbers create unnecessarily large sparse arrays.
    - Arrays aren't ideal for key-value frequency storage.
  Use a Map or a JavaScript object instead.
  */
  const hashArray: number[] = [];

  for (let i = 0; i < nums.length; i++) {
    if (hashArray[nums[i]!] === undefined) {
      hashArray[nums[i]!] = 0;
      hashArray[nums[i]!]! += 1;
    } else if (hashArray[nums[i]!] !== undefined) {
      hashArray[nums[i]!]! += 1;
    } else {
      console.log("Failed to create hash map!!!");
      break;
    }
  }

  let x = -1;
  let y = -1;

  /*
  Problem 2: Your second loop doesn't handle duplicates correctly

  You're checking whether the complement exists, but you're not ensuring that the complement belongs to a different index.
  
  nums = [3, 3]
  target = 6

  You need to return [0, 1], not [0, 0].

   */
  for (let i = 0; i < nums.length; i++) {
    if (hashArray[target - nums[i]!]! > 0) {
      x = i;
      y = nums.indexOf(target - nums[i]!);
    }
  }

  /*
  Problem 3: Incorrect condition

  if ((x && y) > -1)
  This doesn't check whether both variables are greater than -1.

  if (x > -1 && y > -1)
  However, you don't actually need this condition if you return as soon as you find the answer.
   */
  if ((x && y) > -1) {
    return [x, y];
  } else {
    return [];
  }
}

// Fixed version (keeping your two-loop approach)
function twoSum3(nums: number[], target: number): number[] {
  const hashMap = new Map<number, number>();

  // First loop: Store numbers and their frequencies
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i]!;
    hashMap.set(num, (hashMap.get(num) ?? 0) + 1);
  }

  // Second loop: Find the complement
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i]!;

    if (hashMap.has(complement)) {
      // Ensure we don't use the same index twice
      if (complement !== nums[i]! || hashMap.get(complement)! > 1) {
        const j = nums.indexOf(complement);

        if (i !== j) {
          return [i, j];
        }
      }
    }
  }

  return [];
}

// Optimal solution: One-pass Hash Map
function twoSum4(nums: number[], target: number): number[] {
  const hashMap = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i]!;

    if (hashMap.has(complement)) {
      return [hashMap.get(complement)!, i];
    }

    hashMap.set(nums[i]!, i);
  }

  return [];
}
/*
Iteration walkthrough
  i	  Current number	  Complement	  Hash Map
  0	       2	              7	         {2: 0}
  1	       7	              2	        Found 2
*/

// Code Run
console.log(twoSum4([2, 7, 11, 15], 9));
console.log(twoSum4([3, 2, 4], 6));
console.log(twoSum4([3, 3], 6));

/*
Complexity comparison

Function	      Approach	       Time Complexity (Worst Case)*	     Space Complexity
twoSum1	       Brute Force                  O(n²)                          O(1)
twoSum2	    Array as Hash Map	              O(n²)	                         O(n + R)
twoSum3	    Two-pass Hash Map	              O(n²)	                         O(n)
twoSum4	    One-pass Hash Map	              O(n) average	                 O(n)

Space: O(n + R), where R is the largest non-negative array index used.

Important: Since JavaScript arrays use non-negative integer indices, negative numbers become properties rather than normal array indices. Large positive values can also create sparse arrays.

Why do we use average case?

Consider these two operations:
  1. Array traversal: O(n) worst case.
  2. Hash Map lookup: O(1) average case.

JavaScript Maps use hashing internally. In normal circumstances, lookups and insertions are constant time. However, hash collisions can theoretically make individual operations slower.

Therefore:
Operation	    Average 	    Worst case
Map has()	      O(1)	        O(n)*
Map get()	      O(1)	        O(n)*
Map set()	      O(1)	        O(n)*
Your Two Sum	  O(n)	        O(n²)*

These are theoretical bounds under a conventional hash-table collision model, not a guaranteed specification of JavaScript's internal implementation.
*/
