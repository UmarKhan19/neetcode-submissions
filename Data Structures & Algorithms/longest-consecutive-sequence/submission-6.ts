class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const seen: Set<number> = new Set(nums);

        let maxSeqLen: number = 0;

        for (let idx = 0; idx < nums.length; idx++) {
            if (!seen.has(nums[idx] + 1)) {
                let currentSeqLen = 1;

                while (seen.has(nums[idx] - currentSeqLen)) {
                    currentSeqLen++;
                }

                if (currentSeqLen > maxSeqLen) {
                    maxSeqLen = currentSeqLen;
                }
            }
        }

        return maxSeqLen;
    }
}

// initialize a set `seen` with the values of the input array
// initialize a variable `maxSeqLen` to store the longest consecutive sequence length found
// loop over the input array
// - check whether it is the end of the sequence
//   - if true: loop till you find first element of the sequence
//     - loop ends
//     - check whether the found sequence is longer then the `maxSeqLen`
//       - if true: update `maxSeqLen` 
//       - else: do nothing
//   - else: do nothing
// loop ends
// return `maxSeqLen`