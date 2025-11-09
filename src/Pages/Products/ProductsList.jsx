import axios from 'axios';
import React, { useEffect, useState } from 'react';

const productsList = () => {
  const [products, setproducts] = useState([]);

  useEffect(() => {
    axios({
      url: "http://localhost/index.php/project_rashed_SMS/Project_rashed/api/product",
      method: "GET",
    })
      .then((res) => {
        console.log(res.data);
        setproducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th scope="col">Id</th>
            <th scope="col">Name</th>
            <th scope="col">Category</th>
            <th scope="col">Description</th>
          
          </tr>
        </thead>
        <tbody>
          {products.map((product, i) => (
            <tr key={i}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>{product.description}</td>
             
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default productsList;
