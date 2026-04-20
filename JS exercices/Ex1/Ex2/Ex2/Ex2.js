console.log("1. Produit matriciel :");
const MATRIX_1 = [
    [3,8,5],
    [1,9,0],
    [2,4,6]
];

const MATRIX_2 = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
];

console.log("Matrice 1 : ");
console.log(MATRIX_1);
console.log("Matrice 2 : ");
console.log(MATRIX_2);

console.log("Produit des matrices (MATRIX_1 * MATRIX_2) : ");

let MATRIX_RESULT = [];

// On itère pour chaque cellule de la matrice résultat
for(let result_y=0; result_y<3; result_y++){
    MATRIX_RESULT[result_y] = []; // Assigne la ligne courante à un tableau vide, sinon MATRIX_RESULT[result_y] est "undefined" et MATRIX_RESULT[result_y][result_x] provoque une erreur
    for(let result_x=0; result_x<3; result_x++){
        let sum = 0;
        for(let i=0; i<3; i++){
            sum += MATRIX_1[result_y][i] * MATRIX_2[i][result_x];
        }
        MATRIX_RESULT[result_y][result_x] = sum;
    }
}

console.log(MATRIX_RESULT);
