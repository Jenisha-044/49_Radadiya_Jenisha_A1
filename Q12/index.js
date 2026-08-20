function getUserData(userId) {
  return new Promise((resolve, reject) => {
    console.log("Step 1: Fetching user data...");
    setTimeout(() => {
      if (userId) {
        resolve({ userId: userId, name: "Jenisha", role: "Developer" });
      } else {
        reject("Error: Invalid User ID");
      }
    }, 1000);
  });
}

function getOrders(user) {
  return new Promise((resolve, reject) => {
    console.log(`Step 2: Fetching orders for ${user.name}...`);
    setTimeout(() => {
      const mockOrders = [
        { id: 101, item: "Keyboard", price: 1500 },
        { id: 102, item: "Mouse", price: 800 },
        { id: 103, item: "Headphones", price: 2000 }
      ];
      resolve({ user: user, orders: mockOrders });
    }, 1000);
  });
}

function calculateTotal(data) {
  return new Promise((resolve, reject) => {
    console.log("Step 3: Calculating total amount...");
    setTimeout(() => {
      const totalAmount = data.orders.reduce((sum, order) => sum + order.price, 0);
      resolve({
        userName: data.user.name,
        totalItems: data.orders.length,
        totalAmount: totalAmount
      });
    }, 1000);
  });
}

const targetUserId = 1;

getUserData(targetUserId)
  .then((user) => {
    return getOrders(user);
  })
  .then((orderData) => {
    return calculateTotal(orderData);
  })
  .then((finalResult) => {
    console.log("\n--- Final Summary ---");
    console.log(`Customer: ${finalResult.userName}`);
    console.log(`Items Purchased: ${finalResult.totalItems}`);
    console.log(`Total Payable Amount: ₹${finalResult.totalAmount}`);
  })
  .catch((error) => {
    console.error("Pipeline Failed:", error);
  });