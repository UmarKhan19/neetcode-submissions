class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;

        const counts: number[] = new Array(26).fill(0);

        for (let idx = 0; idx < s.length; idx++) {
            counts[s[idx].charCodeAt(0) - 'a'.charCodeAt(0)]++;
            counts[t[idx].charCodeAt(0) - 'a'.charCodeAt(0)]--;
        }

        for (const count of counts) {
            if (count !== 0) return false;
        }

        return true;

    }
}
