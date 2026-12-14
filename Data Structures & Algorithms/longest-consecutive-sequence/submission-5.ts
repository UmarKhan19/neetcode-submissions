class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const hasSeen: Set<number> = new Set(nums);

        let longestSeqLen: number = 0

        for (let num of nums) {
            let currentSeqLen: number = 1
            if (hasSeen.has(num - 1)) {
                continue;
            }

            let currentNumCheck = num + 1
            while (hasSeen.has(currentNumCheck)) {
                currentSeqLen++
                currentNumCheck++
            }

            if (currentSeqLen > longestSeqLen) longestSeqLen = currentSeqLen;
        }

        return longestSeqLen
    }
}
