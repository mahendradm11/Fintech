package com.nichinsoft.pl_monitor_tool.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.nichinsoft.pl_monitor_tool.model.Stock;


@Repository
public interface StockRepository extends JpaRepository<Stock, String> {
    // This now matches the variable name 'nifty50Flag'
    List<Stock> findByNifty50Flag(Integer nifty50Flag); 
}