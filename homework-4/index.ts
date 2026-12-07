type DeliveryMethod = "pickup" | "courier";

interface Order {
  productName: string;
  unitPrice: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  isUrgent: boolean;
}

interface OrderCalculation {
  subtotal: number;
  deliveryCost: number;
  urgencyFee: number;
  total: number;
}

function calculateOrder(order: Order): OrderCalculation {
  const subtotal = order.unitPrice * order.quantity;
  const deliveryCost = order.deliveryMethod === "pickup" ? 0 : 300;
  const urgencyFee = order.isUrgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgencyFee;

  return { subtotal, deliveryCost, urgencyFee, total };
}

function validateOrder(order: Order): string | null {
  if (order.productName.trim() === "") {
    return "название не может быть пустым";
  }

  if (
    typeof order.unitPrice !== "number" ||
    !Number.isFinite(order.unitPrice) ||
    order.unitPrice < 0
  ) {
    return "цена должна быть неотрицательным конечным числом";
  }

  if (
    typeof order.quantity !== "number" ||
    !Number.isInteger(order.quantity) ||
    order.quantity <= 0
  ) {
    return "количество должно быть целым числом больше 0";
  }

  return null;
}

function printOrder(order: Order): void {
  const error = validateOrder(order);

  if (error !== null) {
    console.log(`Ошибка заказа «${order.productName}»: ${error}`);
    return;
  }

  const calc = calculateOrder(order);
  console.log(
    `${order.productName} | подытог: ${calc.subtotal} | доставка: ${calc.deliveryCost} | срочность: ${calc.urgencyFee} | итого: ${calc.total}`
  );
}

const orders: Order[] = [
  {
    productName: "Набор стикеров",
    unitPrice: 250,
    quantity: 4,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    productName: "Футболка",
    unitPrice: 1200,
    quantity: 2,
    deliveryMethod: "courier",
    isUrgent: true,
  },
  {
    productName: "Значок",
    unitPrice: 150,
    quantity: 0,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    productName: "Плакат",
    unitPrice: -100,
    quantity: 1,
    deliveryMethod: "courier",
    isUrgent: false,
  },
];

orders.forEach(printOrder);