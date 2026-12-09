class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid: number[][]): number {
        const rows = grid.length;
        if (rows === 0) {
            return 0;
        }

        const cols = grid[0].length;
        if (cols === 0) {
            return 0;
        }

        let queue: number[][] = [];
        let fresh = 0;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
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
                const [r, c] = queue[head++];
                for (const [dr, dc] of directions) {
                    const nr = r + dr;
                    const nc = c + dc;

                    if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) {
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
