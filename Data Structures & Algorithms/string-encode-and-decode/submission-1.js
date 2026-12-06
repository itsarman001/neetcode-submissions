class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encodedString = "";
        const delimiter = String.fromCharCode(256);
      
        for (let str of strs) {
            const len = str.length;
            encodedString += `${len}${delimiter}${str}`;
        }

        return encodedString;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const decodedStr = [];

        const delimiter = String.fromCharCode(256);
        let i = 0;

        while (i < str.length) {
            let j = i;

            while (str[j] !== delimiter) j++;

            const len = Number(str.slice(i, j));
            const trimStart = j + 1;
            const trimEnd = trimStart + len;

            decodedStr.push(str.slice(trimStart, trimEnd));

            i = trimEnd;
        }

        return decodedStr;
    }
}
