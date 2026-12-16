class Solution {
  /**
   * @param {string} s
   * @return {boolean}
   */
  isPalindrome(s: string): boolean {
    let leftPointer: number = 0;
    let rightPointer: number = s.length - 1;

    while (leftPointer < rightPointer) {
      while (!this.isAlphanumeric(s[leftPointer])) {
        leftPointer++;
      }

      while (!this.isAlphanumeric(s[rightPointer])) {
        rightPointer--;
      }

      if (rightPointer < leftPointer) break;

      if (s[leftPointer].toLowerCase() !== s[rightPointer].toLowerCase()) {
        return false;
      }

      rightPointer--;
      leftPointer++;
    }

    return true;
  }

  isAlphanumeric(str: string): boolean {
    return /^[a-z0-9]+$/i.test(str);
  }
}
