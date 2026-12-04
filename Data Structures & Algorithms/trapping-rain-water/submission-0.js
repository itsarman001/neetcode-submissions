class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        const n = height.length;
        if(n === 0) return 0;

        const left = [];
        const right = [];

        left[0] = height[0];
        for(let i = 1; i < n; i++) {
            left[i] = Math.max(height[i], left[i-1])
        }

        right[n-1] = height[n-1];
        for(let i = n-2; i >= 0; i--) {
            right[i] = Math.max(height[i], right[i+1])
        }

        let output = 0;
        for(let i = 1; i < n; i++) {
            output += Math.max(0, Math.min(left[i], right[i])-height[i])
        }

        return output;
    }
}
