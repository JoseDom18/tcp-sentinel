package com.hefesto.tcpsentinel.testconfigmanagement.domain;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.EvaluationStandard.StandardType;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import static org.junit.jupiter.api.Assertions.*;

class EvaluationStandardTest {

    @Test
    @DisplayName("Should evaluate boolean STATE standard correctly")
    void evaluateBooleanState() {
        EvaluationStandard standardTrue = new EvaluationStandard(StandardType.STATE, "true", null);
        assertTrue(standardTrue.evaluate("true"));
        assertTrue(standardTrue.evaluate("1"));
        assertFalse(standardTrue.evaluate("false"));

        EvaluationStandard standardFalse = new EvaluationStandard(StandardType.STATE, "false", null);
        assertTrue(standardFalse.evaluate("false"));
        assertFalse(standardFalse.evaluate("true"));
    }

    @ParameterizedTest
    @CsvSource({
            "GREATER_THAN, 10.0, 15.0, true",
            "GREATER_THAN, 10.0, 5.0, false",
            "GREATER_THAN, 10.0, 10.0, false",
            "LESS_THAN, 10.0, 5.0, true",
            "LESS_THAN, 10.0, 15.0, false",
            "EQUAL, 10.0, 10.0, true",
            "EQUAL, 10.0, 10.1, false",
            "GREATER_OR_EQUAL, 10.0, 10.0, true",
            "GREATER_OR_EQUAL, 10.0, 10.1, true",
            "GREATER_OR_EQUAL, 10.0, 9.9, false",
            "LESS_OR_EQUAL, 10.0, 10.0, true",
            "LESS_OR_EQUAL, 10.0, 9.9, true",
            "LESS_OR_EQUAL, 10.0, 10.1, false"
    })
    @DisplayName("Should evaluate single parameter numerical comparison standards correctly")
    void evaluateSingleParameterComparison(StandardType standardType, String targetValue, String actualValue, boolean expectedResult) {
        EvaluationStandard standard = new EvaluationStandard(standardType, targetValue, null);
        assertEquals(expectedResult, standard.evaluate(actualValue));
    }

    @Test
    @DisplayName("Should evaluate BETWEEN standard range correctly")
    void evaluateBetweenRange() {
        EvaluationStandard betweenStandard = new EvaluationStandard(StandardType.BETWEEN, "5.0", "15.0");
        assertTrue(betweenStandard.evaluate("5.0"));
        assertTrue(betweenStandard.evaluate("10.0"));
        assertTrue(betweenStandard.evaluate("15.0"));
        assertFalse(betweenStandard.evaluate("4.99"));
        assertFalse(betweenStandard.evaluate("15.01"));
    }

    @Test
    @DisplayName("Should return false on invalid numerical format")
    void evaluateInvalidNumberFormat() {
        EvaluationStandard standard = new EvaluationStandard(StandardType.GREATER_THAN, "10.0", null);
        assertFalse(standard.evaluate("invalid_number"));
    }

    @Test
    @DisplayName("Should return true if standard type is null")
    void evaluateNullStandardType() {
        EvaluationStandard standard = new EvaluationStandard(null, null, null);
        assertTrue(standard.evaluate("any_value"));
    }
}
