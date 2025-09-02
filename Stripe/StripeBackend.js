require ('dotenv').config();

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const stripe = require('stripe')(process.env.MY_STRIPE_SECRATE_KEY);

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.post("/create-payment-intent", async (req, res) => {
  try {
    const { amount, currency, stripeCustomerId } = req.body;
    console.log("Incoming request:", req.body);
    
    let customerId = stripeCustomerId;
    if (!customerId) {
      const  newCustomer = await stripe.customers.create();
      customerId = newCustomer.id;
    }

    const ephemeralKey = await stripe.ephemeralKeys.create(
      { customer: customerId },
      // { apiVersion: "2020-08-27" }
      // { apiVersion: "2024-06-20" } 
      { apiVersion: "2022-11-15" }
    );

    const paymentIntent = await stripe.paymentIntents.create({
      amount,       
      currency,
      customer: customerId,
      // payment_method_types: ["card"],
      automatic_payment_methods: {
        enabled: true,
      }     
    });
    console.log('paymentIntent output:', paymentIntent);
    res.send({ 
      paymentIntent: paymentIntent.client_secret,
      ephemeralKey: ephemeralKey.secret,
      customerId,
       });
  } catch (error) {
    console.error("Stripe Error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Stripe backend running on port ${PORT}`));
