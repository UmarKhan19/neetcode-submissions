class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const freqMap: Map<number, number> = new Map();

        for (const num of nums) {
            freqMap.set(num, (freqMap.get(num) ?? 0) + 1 );
        }

        const freqBucket: number[][] = new Array(nums.length + 1). fill(null).map(()=>[]);

        for (const [num, freq] of freqMap) {
            freqBucket[freq].push(num);
        }

        const responseArray: number[] = [];

        for (const numBucket of freqBucket.reverse()) {
            if (numBucket.length > 0) {
                for (const num of numBucket) {
                    responseArray.push(num);

                    if (responseArray.length === k) return responseArray;
                }
            }
        }
    }
}
