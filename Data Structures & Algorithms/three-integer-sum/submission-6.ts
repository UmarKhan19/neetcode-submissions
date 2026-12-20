class Solution {
  threeSum(nums: number[]): number[][] {
    const sorted = [...nums].sort((a, b) => a - b);
    const result: number[][] = [];

    for (let i = 0; i < sorted.length - 2; i++) {
      // We need negative numbers or an array full of zero to make the sum of three numbers equal to 0. And we need an array of size atleast 3 in order to have triplets (the constraints say the minimum length will be 3, but still)
      if (sorted[i] > 0) break;

      if (i > 0 && sorted[i] === sorted[i - 1]) {
        continue;
      }

      let left = i + 1;
      let right = sorted.length - 1;

      while (left < right) {
        const sum = sorted[i] + sorted[left] + sorted[right];

        if (sum > 0) {
          right--;
        } else if (sum < 0) {
          left++;
        } else {
          result.push([sorted[i], sorted[left], sorted[right]]);

          left++;
          right--;

          while (left < right && sorted[left] === sorted[left - 1]) {
            left++;
          }

          while (left < right && sorted[right] === sorted[right + 1]) {
            right--;
          }
        }
      }
    }

    return result;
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
