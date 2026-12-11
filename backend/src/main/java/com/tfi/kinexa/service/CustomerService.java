package com.tfi.kinexa.service;

import java.util.List;

import com.tfi.kinexa.model.Customer;

public interface CustomerService {

	Customer createCustomer(Customer c);
	
	Customer getCustomerById(Integer id);
	
	 List<Customer> getAllCustomers();
	
	Customer updateCustomer(Customer c,Integer id);
	
	void deleteCustomerById(Integer id);
	
}
