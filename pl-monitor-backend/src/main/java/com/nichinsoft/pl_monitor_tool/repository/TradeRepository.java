package com.nichinsoft.pl_monitor_tool.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.nichinsoft.pl_monitor_tool.model.Trade;

@Repository
public interface TradeRepository extends JpaRepository<Trade, Long> {

    // For Requirement: "Sum of all Quantity till today/yesterday"
    List<Trade> findByStockCodeIdAndTradeDateLessThanEqualAndIsDeletedFalse(String codeId, LocalDate date);

    // For Requirement: "Trade Entry Screen Load"
    List<Trade> findByIsDeletedFalse();
    
    // For Requirement: "Trades details popup window"
    List<Trade> findByStockCodeIdAndIsDeletedFalse(String codeId);
}