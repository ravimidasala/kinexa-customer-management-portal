package com.tfi.kinexa.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tfi.kinexa.model.Customer;
import com.tfi.kinexa.repo.CustomerRepo;

@Service
public class CustomerServiceImplementation implements CustomerService {

	@Autowired
	CustomerRepo customerRepo;
	
	@Override
	public Customer createCustomer(Customer c) {
		
		return customerRepo.save(c);
	}

	@Override
	public Customer getCustomerById(Integer id) {
		 
		return customerRepo.findById(id).get();
	}

	@Override
	public List<Customer> getAllCustomers() {
		 
		return customerRepo.findAll();
	}

	@Override
	public Customer updateCustomer(Customer c,Integer id) {
		 
		 Customer updatedCustomer=getCustomerById(id);
		 
		 updatedCustomer.setFirstName(c.getFirstName());
		 updatedCustomer.setLastName(c.getLastName());
		 updatedCustomer.setEmail(c.getEmail());
		 updatedCustomer.setPassword(c.getPassword());
		 updatedCustomer.setLoc(c.getLoc());
 		 updatedCustomer.setPhno(c.getPhno());
		 updatedCustomer.setState(c.getState());
		 updatedCustomer.setUserName(c.getUserName());
		
		return  customerRepo.save(updatedCustomer);
	}

	@Override
	public void deleteCustomerById(Integer id) {
		
		customerRepo.deleteById(id); 
		
		
	}

}
