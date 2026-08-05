package com.hefesto.tcpsentinel.users.adapter.in.web;

import com.hefesto.tcpsentinel.users.application.port.in.AccountClaimCommand;
import com.hefesto.tcpsentinel.users.application.port.in.AccountClaimUseCase;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users/claim")
class AccountClaimController {

    private final AccountClaimUseCase accountClaimUseCase;

    AccountClaimController(AccountClaimUseCase accountClaimUseCase) {
        this.accountClaimUseCase = accountClaimUseCase;
    }

    @PostMapping
    ResponseEntity<AccountClaimResponse> claimAccount(@RequestBody AccountClaimRequest request) {
        AccountClaimCommand command = new AccountClaimCommand(
                request.userName(),
                request.name(),
                request.lastName(),
                request.password()
        );
        accountClaimUseCase.claimAccount(command);
        return ResponseEntity.ok(new AccountClaimResponse("Account successfully claimed."));
    }

    public record AccountClaimRequest(String userName, String name, String lastName, String password) {}
    public record AccountClaimResponse(String message) {}
}
