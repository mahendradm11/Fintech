package com.nichinsoft.pl_monitor_tool.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "trades_list")
@Data                 // Generates Getters, Setters, toString, etc.
@NoArgsConstructor    // Required by JPA
@AllArgsConstructor   // Required for building objects
public class Trade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "trade_no")
    private Long tradeNo;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "code_id", nullable = false)
    private Stock stock;

    @Column(name = "trade_dt", nullable = false)
    private LocalDate tradeDate;

    @Column(name = "side", length = 1, nullable = false)
    private String side; // 'B' for Buy, 'S' for Sell

    @Column(name = "trade_price", nullable = false)
    private Double tradePrice;

    @Column(name = "quantity", nullable = false)
    private Integer quantity;

    @Column(name = "is_deleted")
    private Boolean isDeleted = false;
    @Column(name = "update_source")
    private String updateSource;

    // Manually add this if Lombok @Data is acting up in Eclipse
    public void setUpdateSource(String updateSource) {
        this.updateSource = updateSource;
    }
    public String getUpdateSource() {
        return updateSource;
    }

    /* * SENIOR NOTE: If your Eclipse still shows "getSide() undefined" 
     * even with @Data, uncomment the methods below to fix the 
     * compilation error immediately.
     */
    
    /*
    public String getSide() { return side; }
    public Integer getQuantity() { return quantity; }
    public Double getTradePrice() { return tradePrice; }
    public Stock getStock() { return stock; }
    public LocalDate getTradeDate() { return tradeDate; }
    
    public void setSide(String side) { this.side = side; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
    public void setTradePrice(Double tradePrice) { this.tradePrice = tradePrice; }
    public void setStock(Stock stock) { this.stock = stock; }
    public void setTradeDate(LocalDate tradeDate) { this.tradeDate = tradeDate; }
    */
}