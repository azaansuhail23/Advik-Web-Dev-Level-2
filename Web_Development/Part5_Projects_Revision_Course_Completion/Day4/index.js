class Car{
    constructor(name){
        console.log("Car is Created from its object");
        this.name=name;
    }

    print_car_name(){
        console.log(this.name)
    }
}

let BMW = new Car("BMW");
BMW.print_car_name();

let Audi = new Car("Audi");
Audi.print_car_name();