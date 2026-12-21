class Solution {
  /**
   * @param {string} s
   * @return {number}
   */
  lengthOfLongestSubstring(s: string): number {
    let maxSeqLength: number = 0;

    if (s.length === 0) return 0;
    if (s.length === 1) return 1;

    let startPointer: number = 0;
    let endPointer: number = 0;

    let mp: Map<string, number> = new Map();

    for (endPointer; endPointer < s.length; endPointer++) {
        if (mp.has(s[endPointer])){
            startPointer = Math.max(mp.get(s[endPointer])! + 1, startPointer)
        }

        mp.set(s[endPointer], endPointer);
        maxSeqLength = Math.max(maxSeqLength, endPointer - startPointer + 1);
    }

    return maxSeqLength;
  }
}
