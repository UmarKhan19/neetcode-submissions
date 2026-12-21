class Solution {
  /**
   * @param {string} s
   * @return {number}
   */
  lengthOfLongestSubstring(s: string): number {
    let maxSeqLength: number = 0;

    if (s.length === 0) return 0;
    if (s.length === 1) return 1;

    let seqChars: Set<string> = new Set();

    let startPointer: number = 0;
    let endPointer: number = 0;

    for (endPointer; endPointer < s.length; endPointer++) {
        while (seqChars.has(s[endPointer])) {
            seqChars.delete(s[startPointer]);
            startPointer++;
        }
        seqChars.add(s[endPointer]);
        maxSeqLength = Math.max(maxSeqLength, endPointer - startPointer + 1);
    }

    return maxSeqLength;
  }
}
