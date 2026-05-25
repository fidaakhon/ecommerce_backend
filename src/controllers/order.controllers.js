import Order from "../models/order.models.js";

const createOrder = async (req, res) => {
  try {
    const user = req.user._id;
    if (!user) {
      return res
        .status(400)
        .json({ message: "User is required to create an order" });
    }
    const {
      products,
      totalPrice,
      shippingAddress,
      paymentMethod,
      contactPhone,
      contactEmail,
    } = req.body;

    const order = new Order({
      user,
      products,
      totalPrice,
      shippingAddress,
      paymentMethod,
      contactPhone,
      contactEmail,
    });

    const savedOrder = await order.save();
    res.status(201).json({
      message: "Order placed successfully",
      order: savedOrder,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("products.product", "name price category quantity")
      .select("-__v");
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findById(id)
      .populate("products.product", "name price category quantity")
      .select("-__v -user");
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(id, { status }, { new: true })
      .populate("user", "name email")
      .select("-__v");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { createOrder, getOrders, getOrderById, updateOrderStatus };
