package com.banksecure.banking.domain;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

public class Account {

    private UUID id;
    private String accountNumber;
    private String holderName;
    private BigDecimal balance;
    private AccountStatus status;
    private LocalDateTime createdAt;

    public Account(String accountNumber, String holderName) {
        if (accountNumber == null || accountNumber.isBlank()) {            
          throw new IllegalArgumentException("Account number cannot be empty");
        }

        if (holderName == null || holderName.isBlank()) {
            throw new IllegalArgumentException("Account holder name cannot be empty");
        }

        this.id = UUID.randomUUID();
        this.accountNumber = accountNumber;
        this.holderName = holderName;
        this.balance = BigDecimal.ZERO;
        this.status = AccountStatus.ACTIVE;
        this.createdAt = LocalDateTime.now();
    }

}
