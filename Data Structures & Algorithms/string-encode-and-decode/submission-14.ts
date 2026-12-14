class Solution {
  SEPARATOR = "#";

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

    for (let idx = 0; idx < str.length; idx++) {
      const startIndexOfNum = idx;

      while (str[idx] !== this.SEPARATOR) {
        idx++;
      }

      const lengthOfString: number = Number(str.slice(startIndexOfNum, idx));

      const startIndexOfString: number = idx + 1;

      const decodedStr: string = str.slice(startIndexOfString, startIndexOfString + lengthOfString);

      decoding.push(decodedStr);

      idx += lengthOfString;
    }

    return decoding;
  }
}
