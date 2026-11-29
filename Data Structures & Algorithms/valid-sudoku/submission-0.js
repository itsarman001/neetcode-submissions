class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rowSet = Array.from({ length: 9 }, () => new Set());
        const colSet = Array.from({ length: 9 }, () => new Set());
        const gridSet = Array.from({ length: 9 }, () => new Set());

        for(let i=0; i<9; i++) {
            for(let j=0; j<9; j++) {
                const num = board[i][j];
                const gridIndex = Math.floor(i/3) * 3 + Math.floor(j/3);

                if(num === '.') continue;
                if(
                    rowSet[i].has(num) ||
                    colSet[j].has(num) ||
                    gridSet[gridIndex].has(num)
                ) {
                    return false;
                }
                
                rowSet[i].add(num);
                colSet[j].add(num);
                gridSet[gridIndex].add(num);
            }
        }

        return true;
    }
}
