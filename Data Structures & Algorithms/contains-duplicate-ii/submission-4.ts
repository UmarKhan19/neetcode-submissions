class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {boolean}
   */
  containsNearbyDuplicate(nums: number[], k: number): boolean {
    if (k === 0) return false;

    const seen: Set<number> = new Set();

    for (let idx = 0; idx < nums.length; idx++) {

      if (seen.has(nums[idx])) return true;

      seen.add(nums[idx]);

      if (seen.size > k) {
        seen.delete(nums[idx - k]);
      }
    }

    return false;
  }
}
