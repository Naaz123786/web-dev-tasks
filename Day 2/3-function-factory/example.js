function calculator() {

    return {

        add(a,b){
            return a+b;
        },

        subtract(a,b){
            return a-b;
        },

        multiply(a,b){
            return a*b;
        },

        divide(a,b){
            return a/b;
        }

    };

}

const calc = calculator();

console.log(calc.add(10,5));

console.log(calc.multiply(4,6));