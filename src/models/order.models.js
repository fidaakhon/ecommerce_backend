import mongoose from "mongoose";


const orderSchema = new mongoose.Schema(
  {
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    products: [
      {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true,
          },
        quantity: {
            type: Number,
            required: true,
          },
      },
    ],

    totalPrice: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered"],
      default: "pending",
    },
    shippingAddress: {
      type: String,
      required: true,
    },
    paymentMethod: {
      type: String,
        required: true,
        enum: ["credit_card", "paypal", "cash_on_delivery"],
    },
    paymentStatus: {
        type: String,
        enum: ["pending", "paid", "failed"],
        default: "pending",
    },
    transactionId: {
        type: String,
        default: null,
    },
    deliveryDate: {
        type: Date,
    },
    trackingNumber: {
        type: String,
    },
    notes: {
        type: String,
    },

    contactPhone: {
      type: String,
      required: true,
    },
    contactEmail: {
      type: String,
        required: true,
    },

    orderDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;