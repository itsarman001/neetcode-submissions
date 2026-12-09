class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        const count = new Array(26).fill(0);

        let left = 0;
        let maxCount = 0;

        for(let right = 0; right < s.length; right++) {
            const idx = s.charCodeAt(right) - 65;

            count[idx]++;
            maxCount = Math.max(maxCount, count[idx])

            if(right - left + 1 - maxCount > k) {
                count[s.charCodeAt(left) - 65]--;
                left++
            }
        }

        return s.length - left;
    }
}
