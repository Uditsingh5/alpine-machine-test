import { Schema } from "mongoose";

const productSchema = new Schema({
    name: {
      type: String,
      require: [true, "Name is missing"],
    },
    price: {
      type:Number,
      require:[true, "Price is missing"]
    },
    qty: {
      type: Number,
      default: 0
    },
});

const Product = mongoose.model("product", productSchema);
export default Product;
