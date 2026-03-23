package com.nichinsoft.pl_monitor_tool.model;

import java.io.Serializable;
import java.time.LocalDate;
import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Embeddable
@Data
@NoArgsConstructor
@AllArgsConstructor
public class StockPriceId implements Serializable {

    @Column(name = "code_id")
    private String codeId;

    @Column(name = "dt")
    private LocalDate dt;
}