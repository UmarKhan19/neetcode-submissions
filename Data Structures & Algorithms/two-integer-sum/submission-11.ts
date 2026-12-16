class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const seen: Map<number, number> = new Map();

        for (let idx = 0; idx < nums.length; idx++) {
            const complement: number = target - nums[idx];

            const complementIndex = seen.get(complement);
            if (complementIndex !== undefined) {
                return [complementIndex, idx];
            }

            seen.set(nums[idx], idx);
        }
    }
}
