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

            if (seen.has(complement)) {
                return [seen.get(complement), idx];
            }

            seen.set(nums[idx], idx);
        }
    }
}
