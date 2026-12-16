class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const anagrams: Map<string, string[]> = new Map();

        for (const str of strs) {
            const key = this.generateKey(str);

            if (!anagrams.has(key)) {
                anagrams.set(key, []);
            }

            anagrams.get(key).push(str);
        }

        const groupAnagrams: string[][] = []

        for (const [_, value] of anagrams) {
            groupAnagrams.push(value);
        }

        return groupAnagrams;
    }

    generateKey(str: string): string {
        const counts: number[] = new Array(26).fill(0);

        for (const char of str) {
            counts[char.charCodeAt(0) - 'a'.charCodeAt(0)]++;
        }

        return counts.join(",");
    }
}
