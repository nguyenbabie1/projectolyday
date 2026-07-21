package com.csoms.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtService {

  @Value("${app.security.jwt.secret}")
  private String secret;
  @Value("${app.security.jwt.expiration-ms}")
  private long expirationMs;

  public String generateToken(String username, String role) {
    return Jwts.builder()
        .subject(username)
        .claim("role", role)
        .issuedAt(new Date())
        .expiration(new Date(System.currentTimeMillis() + expirationMs))
        .signWith(getSigningKey())
        .compact();
  }

  public String extractUsername(String token) {
    return extractClaims(token).getSubject();
  }

  public boolean isTokenValid(String token) {
    var username = extractUsername(token);
    return username != null && !isExpired(token);
  }

  private Claims extractClaims(String token) {
    return Jwts.parser()
        .verifyWith(getSigningKey())
        .build()
        .parseSignedClaims(token)
        .getPayload();
  }

  private boolean isExpired(String token) {
    return extractClaims(token).getExpiration().before(new Date());
  }

  private SecretKey getSigningKey() {
    byte[] keyBytes = Decoders.BASE64.decode(encodeSecret(secret));
    return Keys.hmacShaKeyFor(keyBytes);
  }

  private String encodeSecret(String value) {
    byte[] bytes = value.getBytes();
    return java.util.Base64.getEncoder().encodeToString(bytes);
  }
}
