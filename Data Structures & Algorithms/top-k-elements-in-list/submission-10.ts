class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        // We would need a frequency map to store the element and their frequency in the input array
        // Iterate over the input array and put the numbers in the frequency map along with their frequecies
        // - In the loop, check if the element already exists in the map.
        //   - If it does not exist: put the number in the map with the value of 1.
        //   - It it exists: increment the frequency of that value by 1 in the map.
        // Loop ends.
        // Initialize an empty bucket array of length input array + 1 and it would store array of numbers.
        // The array would store the numbers in an array at the index equals to their frequency in the input array, therefore the length one more than the input array to store the elements from 1 to the length of input array in case the array is filled with the same number.
        // Iterate over the frequency map.
        // - Store the number in the array of the bucket array at the index equals to the frequency of that number.
        // Loop ends.
        // Create an empty array to store the result.
        // Loop over the bucket array in reverse.
        // - Skip in the iteration if array at current index is empty.
        // - Loop over the array at current index.
        //   - Store the numbers one at a time in the result array.
        //   - Check if the length of the result array equals to the `k`
        //     - If true: return the result array.
        //     - Else: do nothing.

        const frequencyMap: Map<number, number> = new Map();

        for (const num of nums) {
            frequencyMap.set(num, (frequencyMap.get(num) ?? 0) + 1);
        }

        const bucketArray: number[][] = new Array(nums.length + 1).fill(null).map(() => []);

        for (const [num, freq] of frequencyMap) {
            bucketArray[freq].push(num);
        }

        const resultArray: number[] = [];

        for (let idx = bucketArray.length - 1; idx >= 0; idx--) {
            if (bucketArray[idx].length > 0) {
                for (const num of bucketArray[idx]) {
                    resultArray.push(num);

                    if (resultArray.length === k) {
                        return resultArray;
                    }
                }
            }
        }
    }
}
