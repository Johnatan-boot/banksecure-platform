package com.banksecure.banking.domain;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import org.junit.jupiter.api.Test;

class AccountTest {

    @Test
    void shouldCreateAccountSuccessfully() {
        Account account = new Account("12345", "Johnatan");

        assertNotNull(account);
    }

    @Test
    void shouldRejectEmptyAccountNumber() {
        assertThrows(
                IllegalArgumentException.class,
                () -> new Account("", "Johnatan")
        );
    }

    @Test
    void shouldRejectEmptyHolderName() {
        assertThrows(
                IllegalArgumentException.class,
                () -> new Account("12345", "")
        );
    }

    @Test
    void shouldRejectNullHolderName() {
        assertThrows(
                IllegalArgumentException.class,
                () -> new Account("12345", null)
        );
    }

    @Test
    void shouldRejectNullAccountNumber() {
        assertThrows(
                IllegalArgumentException.class,
                () -> new Account(null, "Johnatan")
        );
    }

    @Test
    void shouldRejectBlankAccountNumber() {
        assertThrows(
                IllegalArgumentException.class,
                () -> new Account("   ", "Johnatan")
        );
    }

    @Test
    void shouldRejectBlankHolderName() {
        assertThrows(
                IllegalArgumentException.class,
                () -> new Account("12345", "   ")
        );
    }
}
