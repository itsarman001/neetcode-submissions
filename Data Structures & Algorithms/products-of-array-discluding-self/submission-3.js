class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const prefix = [];
        const suffix = [];

        let product = 1;
        let n = nums.length

        for (let i = 0; i < n; i++) {
            prefix[i] = product;
            product *= nums[i]
        }

        product = 1;

        for(let i = n - 1; i >= 0; i--) {
            suffix[i] = product
            product *= nums[i]
        }

        const result = [];

        for(let i = 0; i < n; i++) {
            result[i] = prefix[i] * suffix[i];
        }

        return result;
    }
} 
