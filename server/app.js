import express from "express"
import productRouter from "./routes/product.route.js";

const app =  express();

app.use(express.json());


// Routes
app.use("/", (req,res) => {
  res.status(200).json({
    "success":true,
    "message" : "Server is Live!"
  })
});

app.use("/product",productRouter);

export default app;