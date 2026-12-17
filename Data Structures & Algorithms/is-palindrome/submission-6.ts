class Solution {
  /**
   * @param {string} s
   * @return {boolean}
   */
  isPalindrome(s: string): boolean {
    let leftPointer: number = 0;
    let rightPointer: number = s.length - 1;

    while (leftPointer < rightPointer) {
      while (!this.isAlphaNumericAscii(s[leftPointer])) {
        leftPointer++;
      }

      while (!this.isAlphaNumericAscii(s[rightPointer])) {
        rightPointer--;
      }

      if (rightPointer < leftPointer) break;

      if (s[leftPointer]?.toLowerCase() !== s[rightPointer]?.toLowerCase()) {
        return false;
      }

      rightPointer--;
      leftPointer++;
    }

    return true;
  }

  isAlphaNumericAscii = (ch: string): boolean => /^[a-z0-9]+$/i.test(ch);
}

// initialize two pointer variables `rightPointer` and `leftPointer` with the values 0 and `s.length` - 1 respectively
// run a while loop for as long as the `rightPointer` is smaller than the `leftPointer`
// - increment the `rightPointer` by 1 until the `s[rightPointer]` is an alphanumeric
// - decrement the `leftPointer` by 1 until the `s[leftPointer]` is an alphanumeric
// - check whether the `rightPointer` is still smaller than the `leftPointer`
//   - if true: check whether `s[rightPointer].toLowerCase()` equals to `s[leftPointer].toLowerCase()`
//     - if true: do nothing
//     - else: return false
//   - else: get out of the loop
// - increment `rightPointer` by 1
// - decrement `leftPointer` by 1
// loop ends
// return true
