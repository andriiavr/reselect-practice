import { useSelector } from "react-redux";
import { selectProducts } from "../redux/selectors";

export const ProductList = () => {
  const products = useSelector(selectProducts);
  return (
    <ul>
      {products.map(({id, name, price}) => (
        <li key={id}>
          <p>Product: {name}</p>
          <p>Price: {price}</p>
        </li>
      ))}
    </ul>
  );
};
