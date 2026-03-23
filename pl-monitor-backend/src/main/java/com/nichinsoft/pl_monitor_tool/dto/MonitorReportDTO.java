package com.nichinsoft.pl_monitor_tool.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class MonitorReportDTO {
    private String code;
    private String name;
    private Double positionT;
    private Double positionTMinus1;
    private Double cashflow;      // Check if this is Double (capital D)
    private Double priceT;
    private Double priceTMinus1;
    private Double percentChange;
    private Double pricePL;
    private Double tradePL;
    private Double totalPL;
}