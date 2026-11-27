import { createSelector } from "@reduxjs/toolkit";

// Select all products
export const selectProducts = (state) => state.products;

export const selectFilter = (state) => state.filter;
// Select only T-Shirts
export const selectTShirts = (state) =>
  state.products.filter((product) => product.category === "t-shirts");
// Select expensive products
// export const selectExpensive = (state) =>
//   state.products.filter((product) => product.price > 12);

export const selectExpensive = createSelector([selectProducts], (products) => {
  return products.filter((product) => product.price > 12);
});

export const selectFilteredProducts = createSelector(
  [selectFilter, selectProducts],
  (filter, products) => {
    return products.filter(product => product.category === filter);
  },
);
