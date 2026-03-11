//Create a function to print a staircase
//Example:
//createStaircase(3);
//Output:
// #
// ##
// ###

//Funcion para hacer la escalera
function createStaircase(n) {
    //For para imprimir cada nivel
    for (let i = 1; i <= n; i++) {
        //Imprime en la consola # repetido segun el nivel actual
        console.log('#'.repeat(i));
    }
}
//El numero de niveles de la escalera
createStaircase(3);