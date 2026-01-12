//E-commerce site
cart = ["Jordans", "Sneakers", "Boots"];

//Promise chain
console.log("Initiating Create Order...");
createOrder(cart)
    .then((orderObj) => {
        console.log("Initiating payment...");
        return proccedToPayment(orderObj);
    })
    .then((paymentInfo) => {
        console.log("Initiating order summary...");
        return showOrderSummary(paymentInfo);
    })
    .then((paymentInfo) => {
        console.log("Updating wallet...");
        return updateWallet(paymentInfo)
    })
    .catch((error) => {
        console.log("Error!", error.message || error);
    })


//Create promise methods
function createOrder(cart) {
    return new Promise((resolve, reject) => {
        if(!validateCart(cart)){
            return reject("The cart is empty!");
        }
        const orderObj = {orderId: "2602", cartItems:  cart, total: 400, wallet: 1000};
        console.log(orderObj);
        setTimeout(() => {
            return resolve(orderObj);
        }, 5000);
    })
} 

function proccedToPayment(orderObj) {
    return new Promise((resolve, reject) => {
        if(orderObj.wallet < orderObj.total) {
            orderObj.state = "Failed";
            return reject(orderObj);
        }
        orderObj.state = "Success";
        console.log(orderObj);
        setTimeout( () => {
            return resolve(orderObj);
        }, 5000);
    })
}

function showOrderSummary(paymentInfo) {
    return new Promise((resolve, reject) => {
        if(!paymentInfo) {
            return reject("Payment Info not found!");
        }
        paymentInfo.orderSummaryId = "101";
        console.log(paymentInfo);
        setTimeout( () => {
            return resolve(paymentInfo);
        }, 5000);
    })
}

function updateWallet(paymentInfo){
    return new Promise((resolve, reject) => {
        if(paymentInfo.state === "Failed"){
            return reject("Last transaction was not successfull!");
        }
        paymentInfo.wallet -= paymentInfo.total;
        console.log(paymentInfo.wallet);
        setTimeout( () => {
            return resolve(paymentInfo);
        }, 5000);
    })
}

function validateCart(cart) {
    return cart.length > 0 ? true : false;
}