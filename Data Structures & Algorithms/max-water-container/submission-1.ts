class Solution {
  /**
   * @param {number[]} heights
   * @return {number}
   */
  maxArea(heights: number[]): number {
    let biggestContainer: number = 0;

    let rightPointer: number = heights.length - 1;
    let leftPointer: number = 0;

    while (rightPointer > leftPointer) {
      const height = Math.min(heights[rightPointer], heights[leftPointer]);
      const width = rightPointer - leftPointer;

      const currentContainerArea = height * width;

      if (currentContainerArea > biggestContainer) {
        biggestContainer = currentContainerArea;
      }

      if (heights[rightPointer] < heights[leftPointer]) {
        rightPointer--;
      } else {
        leftPointer++;
      }
    }

    return biggestContainer;
  }
}

// initialize a variable to store the max area `biggestContainer`
// initialize two pointer variables `leftPointer` and `rightPointer` with values 0 and `heights.length - 1` respectively.
// start a while loop till `leftPointer < rightPointer`
// - height = Math.min(heights[leftPointer], heights[rightPointer])
// - width = rightPointer - leftPointer
// - current container area = width * height
// - check if current container area > `biggestContainer`
//  - if true: update the `biggestContainer` to be equal to the area of current container
//  - else: do nothing
// - check if `heights[leftPointer]` is short
//  - if true: leftPointer++
//  - else rightPointer--
// loop ends
// return `biggestContainer`
