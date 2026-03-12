import React from "react";

import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

const ORDERS = [
  {
    product: "Banana",
    price: 54.6,
    quantity: 3,
  },
  {
    product: "Computer",
    price: 100.5,
    quantity: 4,
  },
  {
    product: "Table",
    price: 1070,
    quantity: 3,
  },
];

export default function App() {
  const [orders, setOrders] = React.useState(ORDERS);

  const caltotal = () => {
    return orders.reduce((total, order) => {
      return total + (order.price * order.quantity);
    }, 0);
  };

  const handledecrease = (index) => {
    setOrders(orders.map((order, i) => {
      if (i === index && order.quantity > 0) {
        return { ...order, quantity: order.quantity - 1 };
      }
      return order;
    }));
  };

  const handleincrease = (index) => {
    setOrders(orders.map((order, i) => {
      if (i === index) {
        return { ...order, quantity: order.quantity + 1 };
      }
      return order;
    }));
  };

  return (
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
        {orders.map((order, index) => (
          <OrderCard 
            key={index}
            product={order.product}
            price={order.price}
            quantity={order.quantity}
            onincrease={() => handleincrease(index)}
            ondecrease={() => handledecrease(index)}
          />
        ))}
      </div>

      <CheckoutButton total={caltotal().toFixed(2)}></CheckoutButton>
    </>
  );
}
