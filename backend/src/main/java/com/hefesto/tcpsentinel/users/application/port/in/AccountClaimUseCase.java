package com.hefesto.tcpsentinel.users.application.port.in;

public interface AccountClaimUseCase {
    void claimAccount(AccountClaimCommand command);
}
