class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {boolean}
   */
  containsNearbyDuplicate(nums: number[], k: number): boolean {
    const releventSeen: Set<number> = new Set();

    for (const idx in nums) {
      const intIdx = +idx;

      if (releventSeen.has(nums[intIdx])) {
        if (Math.abs(intIdx - (intIdx - k)) <= k) {
          return true;
        }
      }

      releventSeen.add(nums[intIdx]);

      if (releventSeen.size > k) {
        releventSeen.delete(nums[intIdx - k]);
      }
    }

    return false;
  }
}
