package com.tfi.kinexa.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.tfi.kinexa.model.Customer;

@Repository
public interface CustomerRepo extends JpaRepository<Customer, Integer> {

}
