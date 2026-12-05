class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minPrice = Infinity;
        let mostProfit = 0;

        for(const price of prices) {
            minPrice = Math.min(minPrice, price);
            mostProfit = Math.max(mostProfit, price - minPrice);
        }

        return mostProfit;
    }
}
