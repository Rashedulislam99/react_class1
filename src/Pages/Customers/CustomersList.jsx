import axios from 'axios';
import React, { useEffect, useState } from 'react';

const CustomersList = () => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    axios({
      url: "http://localhost/index.php/project_rashed_SMS/Project_rashed/api/customer",
      method: "GET",
    })
      .then((res) => {
        console.log(res.data);
        setCustomers(res.data);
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
            <th scope="col">Email</th>
            <th scope="col">Phone</th>
            <th scope="col">Address</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer, i) => (
            <tr key={i}>
              <td>{customer.id}</td>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>{customer.phone}</td>
              <td>{customer.address}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default CustomersList;
