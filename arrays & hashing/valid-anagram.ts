/*
Given two strings s and t, return true if t is an anagram of s, and false otherwise.

Example 1:
    Input: s = "anagram", t = "nagaram"
    Output: true

Example 2:
    Input: s = "rat", t = "car"
    Output: false

Constraints:
    1 <= s.length, t.length <= 5 * 104
    s and t consist of lowercase English letters.
 */

// Brute Force Method

function isAnagram1(s: string, t: string): boolean {
  let isTrue = false;

  if (s.length !== t.length) return isTrue;

  const hashArray = [];

  for (let i = 0; i < 26; i++) {
    hashArray.push(0);
  }

  for (let i = 0; i < s.length; i++) {
    hashArray[s[i]!.charCodeAt(0) - "a".charCodeAt(0)]! += 1;
  }

  for (let i = 0; i < t.length; i++) {
    if (hashArray[t[i]!.charCodeAt(0) - "a".charCodeAt(0)] !== 0) {
      hashArray[t[i]!.charCodeAt(0) - "a".charCodeAt(0)]!--;
      isTrue = true;
    } else {
      isTrue = false;
      break;
    }
  }

  return isTrue;
}

// Code Run
console.log(isAnagram1("anagram", "nagaram"));
console.log(isAnagram1("rat", "car"));
console.log(isAnagram1("aacc", "ccac"));
