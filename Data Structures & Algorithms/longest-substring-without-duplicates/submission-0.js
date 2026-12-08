class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        if(s.length <= 0) return 0;
        if(s.length === 1) return 1;

        const chars = new Set();

        let l = 0;
        let output = 1;

        for(let r = 0; r < s.length; r++) {
            while(chars.has(s[r])) {
                chars.delete(s[l])
                l++
            }

            chars.add(s[r])
            output = Math.max(output, r-l+1)
        }

        return output;
    }
}
