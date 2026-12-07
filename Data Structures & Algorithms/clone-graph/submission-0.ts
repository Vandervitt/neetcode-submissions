/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node: Node | null): Node {
        if (node === null) {
            return null;
        }

        // 记录：原节点 -> 克隆节点
        const oldToNew = new Map<Node, Node>();

        // 功能：给一个原节点，返回它对应的克隆节点
        function dfs(curr: Node): Node {
            // 1. 已经克隆过，直接返回克隆节点（防止环导致死循环，也保证不重复创建）
            const existing = oldToNew.get(curr);
            if (existing !== undefined) {
                return existing;
            }

            // 2. 创建新节点（neighbors 先为空），并立刻登记进 Map
            const copy = new Node(curr.val);
            oldToNew.set(curr, copy);

            // 3. 遍历原节点的所有邻居，把“邻居的克隆”放进新节点的 neighbors
            for (const neighbor of curr.neighbors) {
                copy.neighbors.push(dfs(neighbor));
            }

            return copy;
        }

        return dfs(node);
    }
}
