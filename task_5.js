// Subsystem 1: Inventory
class InventoryManager {
    checkStock(itemId) {
        console.log(`Checking stock for item ${itemId}... Available.`);
        return true;
    }
}

// Subsystem 2: Payment
class PaymentProcessor {
    processPayment(amount) {
        console.log(`Processing payment of $${amount}... Successful.`);
        return true;
    }
}

// Subsystem 3: Shipping
class ShippingService {
    arrangeShipping(itemId) {
        console.log(`Arranging shipping for item ${itemId}... Done.`);
    }
}

// Facade
class OnlineStoreFacade {
    constructor() {
        this.inventory = new InventoryManager();
        this.payment = new PaymentProcessor();
        this.shipping = new ShippingService();
    }

    placeOrder(itemId, price) {
        console.log("--- Starting Order Process ---");
        if (this.inventory.checkStock(itemId)) {
            if (this.payment.processPayment(price)) {
                this.shipping.arrangeShipping(itemId);
                console.log("--- Order Completed Successfully ---");
            }
        }
    }
}

// Usage
const store = new OnlineStoreFacade();
// The client doesn't need to know about inventory, payment, or shipping managers.
store.placeOrder("LaptopX1", 1200);
console.log("-----------------------------");
console.log("-----------------------------");