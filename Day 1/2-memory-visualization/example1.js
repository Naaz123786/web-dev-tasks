let obj1 = {
    name: "Naznin"
};

let obj2 = obj1;

obj2.name = "Akhtar";

console.log(obj1.name);
console.log(obj2.name);

/*
Memory

Stack

obj1 --------\
              \
               ---> Heap

               {
                 name:"Akhtar"
               }

obj2 --------/
*/