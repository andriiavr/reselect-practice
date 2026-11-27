import { ProductList } from "./components/ProductList";

// const selectProducts = (state) => state.products;
// const selectTShirts = (state) =>
//   state.products.filter((product) => product.category === "t-shirts");

function App() {
  // console.log(selectProducts(state));
  return (
    <>
      <ProductList />
    </>
  );
}

export default App;
