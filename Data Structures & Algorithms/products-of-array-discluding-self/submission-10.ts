class Solution {
  /**
   * @param {number[]} nums
   * @return {number[]}
   */
  productExceptSelf(nums: number[]): number[] {
    const products: number[] = [];

    let prefix: number = 1;

    for (let idx = 0; idx < nums.length; idx++) {
      products.push(prefix);
      prefix *= nums[idx];
    }

    let suffix = 1;

    for (let idx = nums.length - 1; idx >= 0; idx--) {
        products[idx] *= suffix;
        suffix *= nums[idx];
    }

    return products;
  }
}

// Create an empty array `products` to store the product of the numbers except self.
// create a variable `prefix` with value 1 initially to store the multiplication of numbers till previous element - 1.
// run a loop over the input array
// - put the prefix at products[idx]
// - make prefix = nums[idx] * prefix
// loop ends
// initialize a variable `suffix` with value 1 to store the multiplication of numbers till next element + 1
// run the loop from last index to the start index of either array
// - product[idx] *= suffix
// - suffix *= nums[idx]
// loop ends
// return `products`
