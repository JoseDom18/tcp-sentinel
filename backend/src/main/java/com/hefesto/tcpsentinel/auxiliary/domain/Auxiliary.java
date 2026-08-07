package com.hefesto.tcpsentinel.auxiliary.domain;

import lombok.AccessLevel;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.time.Instant;
import java.util.UUID;

/**
 * Domain entity representing an Auxiliary in the TCP Sentinel system.
 * Auxiliaries are test helpers who do not have system access.
 */
@Getter
@RequiredArgsConstructor(access = AccessLevel.PRIVATE)
public class Auxiliary {
    private final UUID id;
    private final String fullName;
    private final boolean isActive;
    private final Instant createdAt;
    private final Instant modifiedAt;

    /**
     * Factory method to generate a completely new Auxiliary.
     * Use this when creating an Auxiliary from an incoming command.
     *
     * @param fullName The full name of the auxiliary. Must be non-null and not blank.
     * @return A new active Auxiliary instance.
     * @throws IllegalArgumentException if fullName is invalid.
     */
    public static Auxiliary generateNew(String fullName) {
        validateFullName(fullName);
        Instant now = Instant.now();
        return new Auxiliary(UUID.randomUUID(), fullName, true, now, now);
    }

    /**
     * Factory method to reconstitute an existing Auxiliary from persistent storage.
     * Use this ONLY when loading an already existing entity from the database adapter.
     *
     * @param id The ID of the auxiliary.
     * @param fullName The full name.
     * @param isActive Whether the auxiliary is active (false = soft deleted/inactive).
     * @param createdAt Creation timestamp.
     * @param modifiedAt Last modification timestamp.
     * @return The reconstituted Auxiliary instance.
     */
    public static Auxiliary reconstitute(UUID id, String fullName, boolean isActive, Instant createdAt, Instant modifiedAt) {
        return new Auxiliary(id, fullName, isActive, createdAt, modifiedAt);
    }

    /**
     * Updates the full name of the auxiliary.
     *
     * @param newFullName The new full name.
     * @return A new Auxiliary instance with the updated name and a new modifiedAt timestamp.
     */
    public Auxiliary updateFullName(String newFullName) {
        validateFullName(newFullName);
        return new Auxiliary(this.id, newFullName, this.isActive, this.createdAt, Instant.now());
    }

    /**
     * Sets the active status of the auxiliary.
     * Used for soft deletes (isActive = false).
     *
     * @param newActiveStatus The new status.
     * @return A new Auxiliary instance with the updated status and a new modifiedAt timestamp.
     */
    public Auxiliary updateActiveStatus(boolean newActiveStatus) {
        if (this.isActive == newActiveStatus) {
            return this;
        }
        return new Auxiliary(this.id, this.fullName, newActiveStatus, this.createdAt, Instant.now());
    }

    private static void validateFullName(String fullName) {
        if (fullName == null || fullName.trim().isEmpty()) {
            throw new IllegalArgumentException("fullName cannot be null or empty");
        }
        if (fullName.length() > 255) {
            throw new IllegalArgumentException("fullName cannot exceed 255 characters");
        }
    }
}
