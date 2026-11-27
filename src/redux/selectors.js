// import { createSelector } from "@reduxjs/toolkit";

// Select all products
// export const selectProducts = (state) => state.products;

// export const selectFilter = (state) => state.filter;
// Select only T-Shirts
// export const selectTShirts = (state) =>
//   state.products.filter((product) => product.category === "t-shirts");
// Select expensive products
// export const selectExpensive = (state) =>
//   state.products.filter((product) => product.price > 12);

// export const selectExpensive = createSelector([selectProducts], (products) => {
//   return products.filter((product) => product.price > 12);
// });

// export const selectFilteredProducts = createSelector(
//   [selectFilter, selectProducts],
//   (filter, products) => {
//     return products.filter(product => product.category === filter);
//   },
// );

import { createSelector } from "@reduxjs/toolkit";

const state = {
  students: [
    {
      id: 1,
      name: "Matviy",
      age: 15,
      grade: 10,
    },
    {
      id: 2,
      name: "Nazar",
      age: 15,
      grade: 5,
    },
    {
      id: 3,
      name: "Ivan",
      age: 15,
      grade: 5,
    },
    {
      id: 4,
      name: "Vlad",
      age: 20,
      grade: 6,
    },
    {
      id: 5,
      name: "Kola",
      age: 16,
      grade: 11,
    },
    {
      id: 6,
      name: "Andrii",
      age: 15,
      grade: 12,
    },
    {
      id: 7,
      name: "Lev",
      age: 15,
      grade: 7,
    },
    {
      id: 8,
      name: "Rostyslav",
      age: 17,
      grade: 5,
    },
  ],
};

export const selectStudents = (state) => state.students;
export const selectStudentsCount = (state) => state.students.length;

// export const selectStudentsSmart = state => {
//   selectStudents(state).filter((student) => student.grade >= 10)
// }

export const selectTotalGrade = createSelector(
    [selectStudents],
    students => students.reduce((totalGrade, student)  => totalGrade + student.grade)
)

export const selectStudentsSmart = createSelector(
  [selectStudents],
  (students) => students.filter((student) => student.grade >= 10),
);

export const selectAverageGrade = createSelector(
  [selectTotalGrade, selectStudentsCount],
  (totalGrade, studentCount) => totalGrade / studentCount 
);
