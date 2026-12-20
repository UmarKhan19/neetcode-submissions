class Solution {
  /**
   * @param {number[]} nums
   * @return {number[][]}
   */
  threeSum(nums: number[]): number[][] {
    const sortedArray: number[] = [...nums].sort((a, b) => a - b);
  
    const resultArray: number[][] = [];

    // We need negative numbers or an array full of zero to make the sum of three numbers equal to 0. And we need an array of size atleast 3 in order to have triplets (the constraints say the minimum length will be 3, but still)
    if (sortedArray.length < 3 || sortedArray[0] > 0) {
        return resultArray;
    }

    for (const idx in sortedArray) {
        const fixedPointerNum = sortedArray[+idx];
        
        if (fixedPointerNum === sortedArray[+idx - 1]) {
            continue;
        }

        let rightPointer = sortedArray.length - 1;
        let leftPointer = +idx + 1;

        while (rightPointer > leftPointer) {

            while (sortedArray[rightPointer] === sortedArray[rightPointer + 1]) {
                rightPointer--;
            }

            while (leftPointer - 1 !== +idx && sortedArray[leftPointer] === sortedArray[leftPointer - 1]) {
                leftPointer++;
            }

            if (rightPointer <= leftPointer) break;

            const rightPointerNum = sortedArray[rightPointer];
            const leftPointerNum = sortedArray[leftPointer];

            const addition = fixedPointerNum + rightPointerNum + leftPointerNum
            
            if (addition === 0) {
                resultArray.push([fixedPointerNum, rightPointerNum, leftPointerNum]);
                rightPointer--;
            } else if (addition > 0) {
                rightPointer--;
            } else {
                leftPointer++;
            }
        }
    }

    return resultArray;
  }
}


// sort the input array
// initialize empty result array to store the triplets
// loop over the array
//  - have a fixed pointer that points to the current number at current index
//  - skip the iteration if the number at current index is equal to the number at the previous index
//  - initialize two pointer variables `rightPointer`, and `leftPointer` with values `nums.length - 1` and `idx + 1` respectively.
//  - start a while loop till `rightPointer > leftPointer`
//   - check if `nums[fixedPointer] + nums[leftPointer] + nums[rightPointer] === 0`
//    - if true: push all three numbers in the result array
//    - else if it is more than 0: decrement `rightPointer`
//    - else: increment `leftPointer`
//  - increment index
// loop ends
// return the result array
