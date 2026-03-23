package com.nichinsoft.pl_monitor_tool.model;



import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity                              // CRITICAL: Tells Hibernate this is a DB table
@Table(name = "stocks_list")         // Maps to your MySQL table
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Stock {

    @Id                              // Marks this as the Primary Key
    @Column(name = "code_id", length = 20)
    private String codeId;           // e.g., "TATAMOTORS"

    @Column(name = "stock_name", nullable = false)
    private String name;

    @Column(name = "n50_f")          // Nifty 50 Flag (0 or 1)
    private Integer nifty50Flag;
}
