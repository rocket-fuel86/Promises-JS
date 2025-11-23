function createOrder(orderId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.1) {
        reject("Error");
      }
      else {
        resolve(`Order created: ${orderId}`);
      }
    }, 1000)
  })
}

function processOrder(orderId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.15) {
        reject("Error");
      }
      else {
        resolve(`Order processed: ${orderId}`);
      }
    }, 2000)
  })
}

function deliverOrder(orderId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject("Error");
      }
      else {
        resolve(`Order delivered: ${orderId}`);
      }
    }, 3000)
  })
}

const ORDER_ID = 1;

createOrder(ORDER_ID)
.then((msg) => {
  console.log(msg);
  return processOrder(ORDER_ID);
})
.then((msg) => {
  console.log(msg);
  return deliverOrder(ORDER_ID);
})
.then((msg) => {
  console.log(msg);
  console.log("Finished");
})
.catch((error) => {
  console.error("Error");
});
