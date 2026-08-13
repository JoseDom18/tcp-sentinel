package com.hefesto.tcpsentinel.testconfigmanagement.domain;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

/**
 * Value object representing evaluation criteria for automated PLC variable checkpoints.
 */
@Getter
@AllArgsConstructor(access = AccessLevel.PACKAGE)
public class EvaluationStandard {

    public enum StandardType {
        STATE,
        GREATER_THAN,
        LESS_THAN,
        EQUAL,
        GREATER_OR_EQUAL,
        LESS_OR_EQUAL,
        BETWEEN
    }

    private final StandardType standardType;
    private final String targetValue1;
    private final String targetValue2;

    public static EvaluationStandard create(StandardType standardType, String targetValue1, String targetValue2) {
        validate(standardType, targetValue1, targetValue2);
        return new EvaluationStandard(standardType, targetValue1 != null ? targetValue1.trim() : null, targetValue2 != null ? targetValue2.trim() : null);
    }

    public static EvaluationStandard reconstitute(StandardType standardType, String targetValue1, String targetValue2) {
        if (standardType == null) {
            return null;
        }
        return new EvaluationStandard(standardType, targetValue1, targetValue2);
    }

    public boolean evaluate(String measuredValue) {
        if (measuredValue == null) {
            return false;
        }
        if (standardType == null) {
            return true;
        }
        String value = measuredValue.trim();
        try {
            switch (standardType) {
                case STATE:
                    return evaluateBooleanState(value, targetValue1);
                case GREATER_THAN:
                    return Double.parseDouble(value) > Double.parseDouble(targetValue1);
                case LESS_THAN:
                    return Double.parseDouble(value) < Double.parseDouble(targetValue1);
                case EQUAL:
                    return Double.parseDouble(value) == Double.parseDouble(targetValue1);
                case GREATER_OR_EQUAL:
                    return Double.parseDouble(value) >= Double.parseDouble(targetValue1);
                case LESS_OR_EQUAL:
                    return Double.parseDouble(value) <= Double.parseDouble(targetValue1);
                case BETWEEN:
                    double num = Double.parseDouble(value);
                    double min = Double.parseDouble(targetValue1);
                    double max = Double.parseDouble(targetValue2);
                    return num >= min && num <= max;
                default:
                    return false;
            }
        } catch (NumberFormatException e) {
            return false;
        }
    }

    private static boolean evaluateBooleanState(String val, String target) {
        if (val == null || target == null) return false;
        Boolean valBool = parseBooleanValue(val);
        Boolean targetBool = parseBooleanValue(target);
        if (valBool != null && targetBool != null) {
            return valBool.equals(targetBool);
        }
        return val.equalsIgnoreCase(target.trim());
    }

    private static Boolean parseBooleanValue(String text) {
        if (text == null) return null;
        String s = text.trim().toLowerCase();
        if (s.equals("true") || s.equals("1") || s.equals("on") || s.equals("verdadero") || s.equals("si") || s.equals("sí")) {
            return Boolean.TRUE;
        }
        if (s.equals("false") || s.equals("0") || s.equals("off") || s.equals("falso") || s.equals("no")) {
            return Boolean.FALSE;
        }
        return null;
    }

    private static void validate(StandardType standardType, String targetValue1, String targetValue2) {
        if (standardType == null) {
            return;
        }
        if (standardType == StandardType.STATE) {
            if (targetValue1 == null || targetValue1.isBlank()) {
                throw new IllegalArgumentException("Target value 1 is required for STATE evaluation standard");
            }
        } else if (standardType == StandardType.BETWEEN) {
            if (targetValue1 == null || targetValue1.isBlank() || targetValue2 == null || targetValue2.isBlank()) {
                throw new IllegalArgumentException("Target value 1 and Target value 2 are required for BETWEEN evaluation standard");
            }
            try {
                double min = Double.parseDouble(targetValue1.trim());
                double max = Double.parseDouble(targetValue2.trim());
                if (min > max) {
                    throw new IllegalArgumentException("Target value 1 (min) cannot be greater than Target value 2 (max)");
                }
            } catch (NumberFormatException e) {
                throw new IllegalArgumentException("Target values for BETWEEN evaluation standard must be valid numbers");
            }
        } else {
            if (targetValue1 == null || targetValue1.isBlank()) {
                throw new IllegalArgumentException("Target value 1 is required for numerical evaluation standard");
            }
            try {
                Double.parseDouble(targetValue1.trim());
            } catch (NumberFormatException e) {
                throw new IllegalArgumentException("Target value 1 must be a valid number for standard type " + standardType);
            }
        }
    }
}
