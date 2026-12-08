"use sever"
import razorpay from 'razorpay';
import Payment from '@/models/Payment';
import User from '@/models/User';
import connectDb from '@/db/connectDb';
import { clearAllModuleContexts } from 'next/dist/server/lib/render-server';

export const initiate = async (amount, to_username, paymentform) => {
    await connectDb()
var instance = new Razorpay({
  key_id: process.env.KEY_ID,
  key_secret: process.env.KEY_SECRET
});


let options = {
    amount: Number.parseInt(amount),
    currency: "INR",
}

let x = instance.orders.create(options)

// create a payment object which shows a pending payment in the database
await Payment.create({oid: x.id, amount: amount, to_username: to_username, name: paymentform.name, message: paymentform.message})

return x

}


