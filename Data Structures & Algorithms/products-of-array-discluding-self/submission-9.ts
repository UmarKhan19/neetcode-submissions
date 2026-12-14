class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const resultArray: number[] = [];

        let prefix: number = 1;

        for (let idx = 0; idx < nums.length; idx++) {
            resultArray[idx] = prefix;
            prefix *= nums[idx]
        }

        let postfix = 1

        for (let idx = nums.length - 1; idx >= 0; idx--) {
            resultArray[idx] *= postfix
            postfix *= nums[idx]
        }

        return resultArray
    }
}
