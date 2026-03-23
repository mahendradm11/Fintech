package com.nichinsoft.pl_monitor_tool.controller;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.nichinsoft.pl_monitor_tool.dto.MonitorReportDTO;
import com.nichinsoft.pl_monitor_tool.model.Stock;
import com.nichinsoft.pl_monitor_tool.model.Trade;
import com.nichinsoft.pl_monitor_tool.repository.StockRepository;
import com.nichinsoft.pl_monitor_tool.repository.TradeRepository;
import com.nichinsoft.pl_monitor_tool.service.MonitoringService;

@RestController
@RequestMapping("/api/v1/pl-monitor")
/* * SENIOR NOTE: Changed to 5173 to match your Vite/React terminal. 
 * If you use 'npm start' (CRA), change this back to 3000.
 */
@CrossOrigin(origins = "http://localhost:5173") 
public class MonitorController {

    @Autowired 
    private MonitoringService monitoringService;
    
    @Autowired 
    private TradeRepository tradeRepository;
    
    @Autowired 
    private StockRepository stockRepository;

    // 1. MONITOR SCREEN: Get all stock calculations for a specific date
 // Inside MonitorController.java
    @GetMapping("/report/{date}")
    public ResponseEntity<List<MonitorReportDTO>> getFullReport(
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        
        // Fetch only the Nifty50 stocks (where flag is 1)
        List<Stock> allStocks = stockRepository.findByNifty50Flag(1);
        
        List<MonitorReportDTO> report = allStocks.stream()
            .map(stock -> monitoringService.getReportForStock(stock.getCodeId(), stock.getName(), date))
            .collect(Collectors.toList());
            
        return ResponseEntity.ok(report);
    }

    // 2. TRADE ENTRY: Save a new trade
    @PostMapping("/trades")
    public ResponseEntity<Trade> saveTrade(@RequestBody Trade trade) {
        // Requirement: Trace the source of the entry
        trade.setUpdateSource("tradeentrytool"); 
        
        Trade savedTrade = tradeRepository.save(trade);
        return ResponseEntity.status(201).body(savedTrade);
    }

    // 3. TRADE ENTRY: Load all trades for the grid
    @GetMapping("/trades")
    public List<Trade> getAllTrades() {
        return tradeRepository.findByIsDeletedFalse();
    }

    // 4. POPUP WINDOW: Get specific history for a stock
    @GetMapping("/trades/details/{codeId}")
    public List<Trade> getDetailsForStock(@PathVariable String codeId) {
        return tradeRepository.findByStockCodeIdAndIsDeletedFalse(codeId);
    }
}