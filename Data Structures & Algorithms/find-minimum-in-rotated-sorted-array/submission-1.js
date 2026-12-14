class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        // O(log n) who? Somehow beats 99.7% (◑_◑)
        return Math.min(...nums);
    }
}
