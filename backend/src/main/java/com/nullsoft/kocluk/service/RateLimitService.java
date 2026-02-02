package com.nullsoft.kocluk.service;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import com.nullsoft.kocluk.dto.response.RateLimitResult;
import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.ConsumptionProbe;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.concurrent.TimeUnit;

@Service
public class RateLimitService {

    @Value("${rate-limit.auth.requests:5}")
    private int authRequests;

    @Value("${rate-limit.auth.duration-minutes:1}")
    private int authDurationMinutes;

    @Value("${rate-limit.api.requests:100}")
    private int apiRequests;

    @Value("${rate-limit.api.duration-minutes:1}")
    private int apiDurationMinutes;

    @Value("${rate-limit.admin.requests:200}")
    private int adminRequests;

    @Value("${rate-limit.admin.duration-minutes:1}")
    private int adminDurationMinutes;

    private final Cache<String, Bucket> authBuckets;
    private final Cache<String, Bucket> apiBuckets;
    private final Cache<String, Bucket> adminBuckets;

    public RateLimitService() {
        this.authBuckets = Caffeine.newBuilder()
                .expireAfterAccess(10, TimeUnit.MINUTES)
                .maximumSize(10_000)
                .build();

        this.apiBuckets = Caffeine.newBuilder()
                .expireAfterAccess(10, TimeUnit.MINUTES)
                .maximumSize(10_000)
                .build();

        this.adminBuckets = Caffeine.newBuilder()
                .expireAfterAccess(10, TimeUnit.MINUTES)
                .maximumSize(10_000)
                .build();
    }

    public RateLimitResult tryConsume(String key, String endpointType) {
        Bucket bucket = getBucket(key, endpointType);
        ConsumptionProbe probe = bucket.tryConsumeAndReturnRemaining(1);

        if (probe.isConsumed()) {
            return RateLimitResult.allowed(probe.getRemainingTokens());
        } else {
            long retryAfterSeconds = TimeUnit.NANOSECONDS.toSeconds(probe.getNanosToWaitForRefill());
            return RateLimitResult.blocked(retryAfterSeconds);
        }
    }

    private Bucket getBucket(String key, String endpointType) {
        return switch (endpointType) {
            case "auth" -> authBuckets.get(key, k -> createAuthBucket());
            case "admin" -> adminBuckets.get(key, k -> createAdminBucket());
            default -> apiBuckets.get(key, k -> createApiBucket());
        };
    }

    private Bucket createAuthBucket() {
        Bandwidth limit = Bandwidth.builder()
                .capacity(authRequests)
                .refillGreedy(authRequests, Duration.ofMinutes(authDurationMinutes))
                .build();
        return Bucket.builder().addLimit(limit).build();
    }

    private Bucket createApiBucket() {
        Bandwidth limit = Bandwidth.builder()
                .capacity(apiRequests)
                .refillGreedy(apiRequests, Duration.ofMinutes(apiDurationMinutes))
                .build();
        return Bucket.builder().addLimit(limit).build();
    }

    private Bucket createAdminBucket() {
        Bandwidth limit = Bandwidth.builder()
                .capacity(adminRequests)
                .refillGreedy(adminRequests, Duration.ofMinutes(adminDurationMinutes))
                .build();
        return Bucket.builder().addLimit(limit).build();
    }
}
