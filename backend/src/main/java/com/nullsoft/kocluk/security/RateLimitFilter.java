package com.nullsoft.kocluk.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.nullsoft.kocluk.dto.response.RateLimitErrorResponse;
import com.nullsoft.kocluk.dto.response.RateLimitResult;
import com.nullsoft.kocluk.service.RateLimitService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.LocalDateTime;

@Component
public class RateLimitFilter extends OncePerRequestFilter {

    private final RateLimitService rateLimitService;
    private final ObjectMapper objectMapper;

    public RateLimitFilter(RateLimitService rateLimitService) {
        this.rateLimitService = rateLimitService;
        this.objectMapper = new ObjectMapper();
        this.objectMapper.registerModule(new JavaTimeModule());
        this.objectMapper.disable(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {

        String path = request.getRequestURI();

        // Skip rate limiting for swagger and api-docs
        if (isExcludedPath(path)) {
            filterChain.doFilter(request, response);
            return;
        }

        String clientKey = getClientKey(request);
        String endpointType = getEndpointType(path);

        RateLimitResult result = rateLimitService.tryConsume(clientKey, endpointType);

        if (result.allowed()) {
            response.setHeader("X-RateLimit-Remaining", String.valueOf(result.remainingTokens()));
            filterChain.doFilter(request, response);
        } else {
            handleRateLimitExceeded(request, response, result.retryAfterSeconds());
        }
    }

    private boolean isExcludedPath(String path) {
        return path.startsWith("/swagger-ui") ||
               path.startsWith("/v3/api-docs") ||
               path.startsWith("/swagger-resources") ||
               path.equals("/favicon.ico");
    }

    private String getClientKey(HttpServletRequest request) {
        // Try to get real IP from X-Forwarded-For header (for proxied requests)
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            return xForwardedFor.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }

    private String getEndpointType(String path) {
        if (path.startsWith("/api/v1/auth")) {
            return "auth";
        } else if (path.startsWith("/api/v1/admin")) {
            return "admin";
        }
        return "api";
    }

    private void handleRateLimitExceeded(HttpServletRequest request,
                                         HttpServletResponse response,
                                         long retryAfterSeconds) throws IOException {
        response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setHeader("Retry-After", String.valueOf(retryAfterSeconds));
        response.setHeader("X-RateLimit-Remaining", "0");

        RateLimitErrorResponse errorResponse = new RateLimitErrorResponse(
                LocalDateTime.now(),
                "Rate limit exceeded. Try again in " + retryAfterSeconds + " seconds",
                request.getRequestURI(),
                HttpStatus.TOO_MANY_REQUESTS.value(),
                HttpStatus.TOO_MANY_REQUESTS.getReasonPhrase(),
                retryAfterSeconds
        );

        response.getWriter().write(objectMapper.writeValueAsString(errorResponse));
    }
}
