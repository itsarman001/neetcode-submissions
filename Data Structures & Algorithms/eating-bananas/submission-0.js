class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let left = 1;
        let right = Math.max(...piles);

        while (left < right) {
            const mid = left + Math.floor((right - left) / 2);
            let hours = 0;

            for (const pile of piles) {
                hours += Math.floor((pile + mid - 1) / mid);
            }

            if (hours <= h) right = mid;
            else left = mid + 1;
        }

        return left;
    }
}
