const arrayDesordenado = [5,4,8,3,1];

function insertionSort(array){

    console.log(`Array Desordenado ${array}`);

    for(let i = 1; i < array.length; i++){ 
        let atual = array[i];
        let j = i - 1;
        let troca;
        
        console.log(`Atual = ${atual}`);
        console.log(`J = ${j}`);
        
        while(j >=0 && array[j] >= atual){
            console.log(`Array[j] = ${array[j]} é maior que ${atual}`);
            console.log(`Array[j + 1] = ${array[j + 1]} recebe array[j] = ${array[j]}`);
            array[j + 1] = array[j];
            j--;
            console.log(`Array(while) ${array}`);
        }
        
        console.log(`j = ${j} Array[j + 1] = ${array[j + 1]} recebe atual = ${atual}`);
        array[j + 1] = atual;
        
        console.log(`Array (laço for) ${array}`);
        
    }

    return array;
}

console.log(insertionSort(arrayDesordenado));