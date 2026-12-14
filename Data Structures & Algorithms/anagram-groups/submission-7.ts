class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const anagramMap:Map<string, string[]> = new Map();

        for (const str of strs) {
            const key = this.generateKey(str);

            if (!anagramMap.has(key)) {
                anagramMap.set(key, []);
            }

            const group = anagramMap.get(key);

            group.push(str);
        }

        const resultArray: string[][] = [];

        for (const [_, group] of anagramMap) {
            resultArray.push(group)
        }

        return resultArray;
    }

    generateKey(str:string): string {
        const key: number[] = new Array(26).fill(0);

        for (const char of str.toLowerCase()) {
            key[char.charCodeAt(0) - 'a'.charCodeAt(0)] += 1;
        }

        return key.join(",")
    }
}
