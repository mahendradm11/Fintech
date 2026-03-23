package com.nichinsoft.pl_monitor_tool.repository;

import java.time.LocalDate;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.nichinsoft.pl_monitor_tool.model.StockPrice;
import com.nichinsoft.pl_monitor_tool.model.StockPriceId;

@Repository
public interface StockPriceRepository extends JpaRepository<StockPrice, StockPriceId> {

    // Senior Move: Custom query to fetch just the price for a specific date and stock
    // This is much faster than fetching the whole StockPrice object
    @Query("SELECT sp.price FROM StockPrice sp WHERE sp.id.codeId = :codeId AND sp.id.dt = :dt")
    Optional<Double> findPriceByCodeAndDate(@Param("codeId") String codeId, @Param("dt") LocalDate dt);
}