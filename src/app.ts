//SOLID principales

export interface Order {
    id:number,
    item : string,
    price : number
}

export class OrderManagement{
    private orders : Order[] = [];
    constructor(private validator : IValidator,private calculator: ICalculator){

    }
    getOrders():Order[]{
        return  this.orders;
    } 

    addOrder(item:string, price:number):void{
        const order: Order = {
            id: this.orders.length + 1,
            item,
            price
        };
        this.validator.validate(order);
        this.orders.push(order);
    }
    getOrder(id:number):Order|undefined{
         return this.getOrders().find(order => order.id === id);
    }
    getRevenue():number{
        return this.calculator.getRevenue(this.orders);
    }
    getBuyPower():number{
        return this.calculator.getAverageByPower(this.orders);
    }
 }

 export class premiumOrderManagement extends OrderManagement{
    getOrder(id:number):Order|undefined{
        console.log("Fetching order with premium features");
        return super.getOrder(id);
    }  
 }
interface IValidator {
    validate(order:Order):void;
    
}
interface IPossibleItems{
    getPossibleItems():string[];
}

export class Validator implements IValidator{

constructor(private rules: IValidator[] = []){}


    validate(order:Order):void{
       this.rules.forEach(rule => rule.validate(order));
    }
}


export class ItemValidator implements IValidator {
      private static possibleItems : string[] = [
      "Sponge",
  "Chocolate",
  "Fruit",
  "Red Velvet",
  "Birthday",
  "Carrot",
  "Marble",
  "Coffee"
];

    validate(order: Order): void {
        if (!ItemValidator.possibleItems.includes(order.item)) {
            throw new Error(`Invalid item: ${order.item}. Must be one of: ${ItemValidator.possibleItems.join(", ")}`);
        }   
}
}
export class MaxPriceValidator implements IValidator {
    validate(order:Order):void{
     if(order.price > 100){     
            throw new Error("price must notexceed 100");
        }
    }
}

export class PriceValidator implements IValidator {
    validate(order: Order): void {
        if (order.price > 100) {
            throw new Error("Price must not exceed 100");
        }
    }
}

export class MinPriceValidator implements IValidator {
    validate(order: Order): void {
        if (order.price < 0) {
            throw new Error("Price must not be negative");
        }
    }
}
interface ICalculator {
    getRevenue(orders : Order[]):number;
    getAverageByPower (order:Order[]) : number;
}
export class FinanceCalculator implements ICalculator{

public  getRevenue(orders:Order[]):number{
        return orders.reduce((total, order) => total + order.price, 0);
    }   
    public  getAverageByPower(orders:Order[]):number{
        const totalRevenue = this.getRevenue(orders);
        return orders.length === 0 ? 0 : totalRevenue / orders.length;
    }
    
}