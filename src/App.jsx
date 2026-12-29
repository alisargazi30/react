import Accordion from "./components/Accordion.jsx";
import Product from "./components/Product.jsx";

// عکس محصول‌ها (پیوست تمرین)
import product1 from "./assets/product-1.png";
import product2 from "./assets/product-2.png";
import product3 from "./assets/product-3.png";
import product4 from "./assets/product-4.png";

/* داده هر محصول؛ این مقادیر با props به کامپوننت Product داده می‌شوند */
const products = [
  {
    id: 1,
    image: product1,
    name: "Product_1",
    price: "230$",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis accusamus autem totam ut expedita! Incidunt.",
  },
  {
    id: 2,
    image: product2,
    name: "Product_2",
    price: "410$",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis.",
  },
  {
    id: 3,
    image: product3,
    name: "Product_3",
    price: "32$",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis accusamus",
  },
  {
    id: 4,
    image: product4,
    name: "Product_4",
    price: "75$",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis accusamus Lorem ipsum dolor sit amet consectetur.",
  },
];

export default function App() {
  return (
    <div className="app">
      <Accordion title="Digital products">
        <div className="products">
          {/* کامپوننت Product چهار بار تکرار می‌شود و محتوای آن با props پر می‌شود */}
          {products.map((item) => (
            <Product
              key={item.id}
              image={item.image}
              name={item.name}
              price={item.price}
              description={item.description}
            />
          ))}
        </div>
      </Accordion>
    </div>
  );
}
