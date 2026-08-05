package com.hefesto.tcpsentinel.users.application.service;

import com.hefesto.tcpsentinel.users.application.port.in.AccountClaimCommand;
import com.hefesto.tcpsentinel.users.application.port.in.AccountClaimUseCase;
import com.hefesto.tcpsentinel.users.application.port.out.FindUserPort;
import com.hefesto.tcpsentinel.users.application.port.out.UpdateUserPort;
import com.hefesto.tcpsentinel.users.domain.User;
import org.springframework.security.crypto.password.PasswordEncoder;

class AccountClaimService implements AccountClaimUseCase {

    private final FindUserPort findUserPort;
    private final UpdateUserPort updateUserPort;
    private final PasswordEncoder passwordEncoder;

    AccountClaimService(FindUserPort findUserPort, UpdateUserPort updateUserPort, PasswordEncoder passwordEncoder) {
        this.findUserPort = findUserPort;
        this.updateUserPort = updateUserPort;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void claimAccount(AccountClaimCommand command) {
        User user = findUserPort.findByUserName(command.userName())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        if (user.isActive()) {
            throw new IllegalStateException("User already active or claimed");
        }

        String encodedPassword = passwordEncoder.encode(command.password());
        User claimedUser = user.claimAccount(command.name(), command.lastName(), encodedPassword);

        updateUserPort.update(claimedUser);
    }
}
