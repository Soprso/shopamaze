const Order = require("../model/Order")
const sendEmail = require("../utils/sendEmail")

//create order
const createOrder = async(req,res)=>{
    try {
        const {items, totalAmount, totalAMount, address, paymentId} = req.body
        const normalizedTotalAmount = totalAmount ?? totalAMount

        if(!Array.isArray(items) || items.length === 0 || typeof normalizedTotalAmount !== "number" || normalizedTotalAmount <= 0 || !address){
            return res.status(400).json({message:"Invalid order data"})
        } else{
            const order = new Order({
                user: req.user._id,
                items,
                totalAmount: normalizedTotalAmount,
                address,
                paymentId
            })
            await order.save()

            const message = `Dear ${req.user.name},\n\nThank you for your order! Your order has been succesfully created with the following details:\n\nOrder ID: ${order._id}\nTotal Amount: ${order.totalAmount}\nShipping Address: ${address}\n\nWe will notify you you once your order is shipped.\n\nBest Regards,\nShopAmaze Team`

            await sendEmail(req.user.email, "Order Created", message)
            res.status(201).json({message:"Order created successfully", order})
        }
    } catch (error) {
        res.status(500).json({message:"Error creating order", error})
    }
}

const myorders = async (req,res)=>{
    try {
        const orders = await Order.find({user: req.user._id}).populate("items.productId", "name price")
        res.json(orders)
    } catch (error) {
        res.status(500).json({message:"Error fethcing orders", error})
    }
}

const getOrders =  async(req,res) =>{
    try {
        const orders = await Order.find({}).populate("user", "id name")
        res.json(orders)
    } catch (error) {
        res.status(500).json({message:"Error fetching orders", error})
    }
}

const updateOrderStatus = async(req,res)=>{
    try {
        const {status} = req.body
        const order = await Order.findById(req.params.id)
        if(order){
            order.status = status
            await order.save()
            res.json({message:"Order status updated", order})
        } else {
            res.status(404).json({message:"Order not found"})
        }
    } catch (error) {
        res.status(500).json({message:"Error updating order status", error})
    }
}

module.exports = {
    createOrder,
    myorders,
    getOrders,
    updateOrderStatus
}