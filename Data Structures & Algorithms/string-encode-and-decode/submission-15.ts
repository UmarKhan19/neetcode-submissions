class Solution {
    SEPARATOR = '#'
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        const encoding: string[] = [];

        for (const str of strs) {
            encoding.push(`${str.length}${this.SEPARATOR}${str}`);
        }

        return encoding.join("");
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const decoding: string[] = [];

        let idx = 0;
        while (idx < str.length) {
            const startOfNumIndex: number = idx;

            while (str[idx] !== this.SEPARATOR) {
                idx++;
            }

            const lengthOfStr: number = Number(str.slice(startOfNumIndex, idx));

            const startOfStrIndex: number = idx + 1;
            const endOfStrIndex: number = startOfStrIndex + lengthOfStr
            const currentStr: string = str.slice(startOfStrIndex, endOfStrIndex);

            decoding.push(currentStr);

            idx = endOfStrIndex;
        }

        return decoding;
    }
}

// Encode:
// Create an empty array (`encoding`) to store encoded strings
// Loop over the input array in the encoding.
//   - Get the length of the string.
//   - Create a string in this format: length-of-string_separator_string
//   - Store it in `encoding`.
// Loop ends.
// Join the strings in the `encoding` array with empty string and return it.

// Decode:
// Create an empty array `decoding` to store the decoded strings.
// Loop over the input string
// - Run a loop till you find the separator.
//   - get the length of the string.
// - take the substring from the current index till the current index + length of the string
// - push the substring in the `encoding` array.
// - increase the index to be current index + length of the string
// loop ends
// return the `encoding` string.