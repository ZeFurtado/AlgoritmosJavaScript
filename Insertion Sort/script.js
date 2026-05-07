const arrayDesordenado = [5,4,8,3,1];

function insertionSort(array){

    console.log(`Array Desordenado ${array}`);

    for(let i = 1; i < array.length; i++){ 
        let atual = array[i];
        let j = i - 1;
        let troca;
        
        console.log(`Atual = ${atual}`);
        console.log(`J = ${j}`);
        
        while(array[j] >= atual && j >= 0){
            console.log(`Array[j] ${array[j]} é maior que atual = ${atual}`);
            troca = array[j];
            console.log(`Troca recebe array[j] = ${array[j]}`);
            
            console.log(`Array[j] ${array[j]} recebe atual ${atual}`);
            array[j] = atual;
            
            console.log(`Array[j +1] = ${array[j + 1]} recebe Troca = ${troca}`);
            array[j + 1] = troca;

            console.log(`Array(while) ${array} array[j] ${array[j]} atual ${atual}`);
            j--;
        }
        
        console.log(`Array (laço for) ${array}`);
        
    }

    return array;
}

console.log(insertionSort(arrayDesordenado));