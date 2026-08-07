package com.hefesto.tcpsentinel.auxiliary.application.port.in;

import lombok.Getter;

/**
 * Query for listing Auxiliaries.
 * Can be expanded in the future with pagination and filtering parameters.
 */
@Getter
public class ListAuxiliariesQuery {
    public ListAuxiliariesQuery() {
        // No filters for now
    }
}
