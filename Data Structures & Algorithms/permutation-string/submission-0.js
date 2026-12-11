class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if(s1.length > s2.length) return false;

        const need = {};

        for (let char of s1) {
            need[char] = (need[char] || 0) + 1;
        }

        let left = 0;
        let matched = 0;
        const requiredChar = Object.keys(need).length;

        for(let right = 0; right < s2.length; right++) {
            const rightChar = s2[right];

            if(rightChar in need) {
                need[rightChar]--

                if(need[rightChar] === 0) matched++
            }

            if(matched === requiredChar) return true;

            if(s1.length === right - left + 1) {
                const leftChar = s2[left];

                if(leftChar in need) {
                    if(need[leftChar] === 0) matched--

                    need[leftChar]++
                }

                left++
            }
        }

        return false;
    }
}
