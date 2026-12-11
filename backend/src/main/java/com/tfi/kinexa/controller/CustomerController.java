package com.tfi.kinexa.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.tfi.kinexa.model.Customer;
import com.tfi.kinexa.service.CustomerServiceImplementation;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/customer")
public class CustomerController {

	@Autowired
	CustomerServiceImplementation customerService;
	
	@GetMapping("/hello")
	String hello() {
		return "Welcome To Customer Portal.";
	}
	
 
	@PostMapping("/createcustomer")
	Customer createCustomer(@RequestBody Customer c) { 

	    return customerService.createCustomer(c);
	}
	
	@GetMapping("/customers")
	List<Customer> getAllCustomers(){
		
		return customerService.getAllCustomers();
	}
	
	@GetMapping("/customer/id={id}")
	Customer getCustomerById(@PathVariable Integer id) {
		
		return customerService.getCustomerById(id);
	}
	
	@PutMapping("/updatecustomer/id={id}")
	Customer updateCustomerInfo(@RequestBody Customer c,@PathVariable Integer id) {
		
		return customerService.updateCustomer(c,id);
	} 
	
	@DeleteMapping("/deletecustomer/id={id}")
	String deleteCustomerById(@PathVariable Integer id) {
		customerService.deleteCustomerById(id);
		return "Customer Deleted Successfully";
	}
	
}
