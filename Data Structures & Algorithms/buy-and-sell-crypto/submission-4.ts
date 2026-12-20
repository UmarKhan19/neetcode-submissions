class Solution {
  /**
   * @param {number[]} prices
   * @return {number}
   */
  maxProfit(prices: number[]): number {
    let highestProfit: number = 0;

    if (prices.length < 2) return highestProfit;

    let buyingPointer: number = 0;
    let sellingPointer: number = buyingPointer + 1;

    while (sellingPointer < prices.length) {
      if (prices[buyingPointer] > prices[sellingPointer]) {
        buyingPointer = sellingPointer;
      } else {
        const profit = prices[sellingPointer] - prices[buyingPointer];

        if (profit > highestProfit) {
          highestProfit = profit;
        }
      }

      sellingPointer++;
    }

    return highestProfit;
  }
}

// initialize a variable `highestProfit` with value 0
// return `highestProfit` if the length of `prices` is less than 2
// initialize two variables `buyingPointer` and `sellingPointer` with values 0 and `prices.length - 1` respectively
// run a loop till `buyingPointer < sellingPointer`
//  - calculate the profit
//  - check if the profit is more than `highestProfit`
//   - if true: update `highestProfit` to be equal to the profit
//   - else: do nothing
//  - check if there is a loss
//   - if true: buyingPointer++
//   - else: sellingPointer--
// loop ends
// return `highestProfit`
