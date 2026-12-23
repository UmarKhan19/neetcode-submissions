class MyHashSet {
    private hashSet: Record<string, boolean> = {};
    constructor() {}

    /**
     * @param {number} key
     * @return {void}
     */
    add(key: number): void {
        this.hashSet[key] = true;
        return;
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key: number): void {
        delete this.hashSet[key];
        return;
    }

    /**
     * @param {number} key
     * @return {boolean}
     */
    contains(key: number): boolean {
        return this.hashSet[key] ? true : false;
    }
}

/**
 * Your MyHashSet object will be instantiated and called as such:
 * var obj = new MyHashSet()
 * obj.add(key)
 * obj.remove(key)
 * var param_3 = obj.contains(key)
 */
