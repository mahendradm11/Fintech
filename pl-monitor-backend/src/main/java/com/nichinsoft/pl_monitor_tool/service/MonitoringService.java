package com.nichinsoft.pl_monitor_tool.service;

import java.time.LocalDate;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.nichinsoft.pl_monitor_tool.dto.MonitorReportDTO;
import com.nichinsoft.pl_monitor_tool.model.Trade;
import com.nichinsoft.pl_monitor_tool.repository.StockPriceRepository;
import com.nichinsoft.pl_monitor_tool.repository.TradeRepository;

@Service
public class MonitoringService {

    @Autowired
    private TradeRepository tradeRepository;

    @Autowired
    private StockPriceRepository priceRepository;

    @Transactional(readOnly = true)
    public MonitorReportDTO getReportForStock(String codeId, String name, LocalDate date) {
        LocalDate yesterday = date.minusDays(1);

        // 1. Fetch data
        List<Trade> tradesT = tradeRepository.findByStockCodeIdAndTradeDateLessThanEqualAndIsDeletedFalse(codeId, date);
        Double priceT = priceRepository.findPriceByCodeAndDate(codeId, date).orElse(0.0);
        Double priceT1 = priceRepository.findPriceByCodeAndDate(codeId, yesterday).orElse(0.0);

        // 2. Base Calculations
        Double posT = calculatePosition(codeId, date);
        Double posT1 = calculatePosition(codeId, yesterday);
        Double cashflow = calculateCashflow(codeId, date);
        Double percentChange = (priceT1 != 0) ? ((priceT - priceT1) / priceT1) * 100 : 0.0;

        // 3. Price P&L (Movement of holding from yesterday)
        Double pricePL = (posT1 * (priceT - priceT1)); 

        // 4. Trade P&L (Profit/Loss from trades made JUST today)
        Double tradePL = tradesT.stream()
            .filter(t -> t.getTradeDate().isEqual(date))
            .mapToDouble(t -> t.getSide().equalsIgnoreCase("B") ? 
                (priceT - t.getTradePrice()) * t.getQuantity() : 
                (t.getTradePrice() - priceT) * t.getQuantity())
            .sum();

        Double totalPL = pricePL + tradePL;

        return new MonitorReportDTO(
            codeId, name, posT, posT1, cashflow, 
            priceT, priceT1, percentChange, pricePL, tradePL, totalPL
        );
    }

    // Helper: Calculate total net quantity till a certain date
    public Double calculatePosition(String codeId, LocalDate date) {
        List<Trade> trades = tradeRepository.findByStockCodeIdAndTradeDateLessThanEqualAndIsDeletedFalse(codeId, date);
        return trades.stream()
                .mapToDouble(t -> t.getSide().equalsIgnoreCase("B") ? t.getQuantity() : -t.getQuantity())
                .sum();
    }

    // Helper: Calculate total money spent/received today
    public Double calculateCashflow(String codeId, LocalDate date) {
        List<Trade> trades = tradeRepository.findByStockCodeIdAndTradeDateLessThanEqualAndIsDeletedFalse(codeId, date)
                .stream()
                .filter(t -> t.getTradeDate().isEqual(date))
                .toList();
        
        return trades.stream()
                .mapToDouble(t -> t.getSide().equalsIgnoreCase("B") ? 
                        -(t.getTradePrice() * t.getQuantity()) : (t.getTradePrice() * t.getQuantity()))
                .sum();
    }
}