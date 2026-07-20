import { useState, useCallback } from "react";

const ORDER_KEY = "user_orders";

let orderIdCounter = Date.now();

export default function useOrders() {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDER_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const save = useCallback((data) => {
    localStorage.setItem(ORDER_KEY, JSON.stringify(data));
  }, []);

  const addOrder = useCallback((order) => {
    const newOrder = {
      id: ++orderIdCounter,
      ...order,
      status: "cart",
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => {
      const updated = [newOrder, ...prev];
      save(updated);
      return updated;
    });
    return newOrder;
  }, [save]);

  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders((prev) => {
      const updated = prev.map((o) => (o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o));
      save(updated);
      return updated;
    });
  }, [save]);

  const removeOrder = useCallback((orderId) => {
    setOrders((prev) => {
      const updated = prev.filter((o) => o.id !== orderId);
      save(updated);
      return updated;
    });
  }, [save]);

  const getOrdersByStatus = useCallback((status) => orders.filter((o) => o.status === status), [orders]);
  const cartOrders = orders.filter((o) => o.status === "cart");
  const purchasedOrders = orders.filter((o) => o.status === "purchased");
  const refundedOrders = orders.filter((o) => o.status === "refunded");

  return { orders, addOrder, updateOrderStatus, removeOrder, cartOrders, purchasedOrders, refundedOrders };
}
