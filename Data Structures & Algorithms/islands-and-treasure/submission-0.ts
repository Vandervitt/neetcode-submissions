class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid: number[][]): void {
        const INF = 2147483647;
        const rows = grid.length;
        if (rows === 0) {
            return;
        }
        const cols = grid[0]!.length;
        if (cols === 0) {
            return;
        }

        // 所有宝箱距离自身为 0，一次性全部入队以维持队列中距离单调不减。
        const queue: [number, number][] = [];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r]![c] === 0) {
                    queue.push([r, c]);
                }
            }
        }

        const directions: readonly [number, number][] = [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1],
        ];

        let head = 0;
        while (head < queue.length) {
            const [r, c] = queue[head++]!;

            for (const [dr, dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) {
                    continue;
                }
                // 水(-1)、宝箱(0) 以及已填入更短距离的陆地都不再等于 INF，一并跳过。
                if (grid[nr]![nc] !== INF) {
                    continue;
                }

                // 首次到达未计算陆地即是最短距离：入队前原地改写以充当访问标记，防止重复入队。
                grid[nr]![nc] = grid[r]![c]! + 1;
                queue.push([nr, nc]);
            }
        }
    }
}
