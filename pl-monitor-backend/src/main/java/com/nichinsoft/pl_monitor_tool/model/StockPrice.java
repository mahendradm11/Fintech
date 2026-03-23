package com.nichinsoft.pl_monitor_tool.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "stocks_price_list")
@Data
public class StockPrice {

    @EmbeddedId
    private StockPriceId id;

    @Column(name = "price")
    private Double price;

    @Column(name = "update_source")
    private String updateSource;
}