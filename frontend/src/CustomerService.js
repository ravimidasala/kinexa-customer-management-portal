
import axios from "axios";

const BACKEND_URL = "http://localhost:2027/customer";

// CREATE CUSTOMER
export const insertCustomer = (customer) =>
    axios.post(
        `${BACKEND_URL}/createcustomer`,
        customer
    );

// GET ALL CUSTOMERS
export const getCustomers = () =>
    axios.get(
        `${BACKEND_URL}/customers`
    );

// GET CUSTOMER BY ID
export const getCustomerById = (id) =>
    axios.get(
        `${BACKEND_URL}/customer/id=${id}`
    );

// UPDATE CUSTOMER
export const updateCustomer = (id, customer) =>
    axios.put(
        `${BACKEND_URL}/updatecustomer/id=${id}`,
        customer
    );

// DELETE CUSTOMER
export const deleteCustomer = (id) =>
    axios.delete(
        `${BACKEND_URL}/deletecustomer/id=${id}`
    );
