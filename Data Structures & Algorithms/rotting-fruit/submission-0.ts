class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid: number[][]): number {
        if (grid.length === 0) {
            return 0;
        }

        let queue: number[][] = [];
        let fresh = 0;

        for (let r = 0; r < grid.length; r++) {
            for (let c = 0; c < grid[0].length; c++) {
                if (grid[r][c] === 2) {
                    queue.push([r, c]);
                }
                if (grid[r][c] === 1) {
                    fresh++;
                }
            }
        }

        const directions = [
            [0, 1],
            [0, -1],
            [1, 0],
            [-1, 0],
        ];
        let result = 0;
        let head = 0;
        while (head < queue.length && fresh > 0) {
            const lastHead = queue.length;
            while (head < lastHead) {
                const node = queue[head++];
                for (const [r, c] of directions) {
                    const nr = r + node[0];
                    const nc = c + node[1];

                    if (nr < 0 || nc < 0 || nr >= grid.length || nc >= grid[0].length) {
                        continue;
                    }

                    if (grid[nr][nc] === 1) {
                        grid[nr][nc] = 2;
                        fresh--;
                        queue.push([nr, nc]);
                    }
                }
            }
            result++;
        }

        return fresh > 0 ? -1 : result;
    }
}
