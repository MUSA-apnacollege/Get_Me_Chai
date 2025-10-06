import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Payment from '@/models/Payment';
import User from '@/models/User';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const username = searchParams.get('username');
    
    if (!username) {
      return NextResponse.json({ error: 'Username required' }, { status: 400 });
    }

    await connectDB();
    
    const user = await User.findOne({ username });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const payments = await Payment.find({ 
      toUser: user._id,
      status: 'completed'
    })
    .sort({ createdAt: -1 })
    .limit(10);

    return NextResponse.json(payments);
  } catch (error) {
    console.error('Error fetching payments:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { name, message, amount, toUsername, razorpayOrderId, razorpayPaymentId } = await request.json();
    
    await connectDB();
    
    const toUser = await User.findOne({ username: toUsername });
    if (!toUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const payment = await Payment.create({
      name,
      message,
      amount,
      toUsername,
      toUser: toUser._id,
      razorpayOrderId,
      razorpayPaymentId,
      status: razorpayPaymentId ? 'completed' : 'pending',
    });

    return NextResponse.json(payment);
  } catch (error) {
    console.error('Error creating payment:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}