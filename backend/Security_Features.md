# Security Features - Backend

Overview of Spring Security implementation with JWT authentication and role-based authorization.

---

## 🔐 Quick Summary

- ✅ **JWT Authentication** - Stateless, token-based authentication
- ✅ **Password Hashing** - BCryptPasswordEncoder for secure password storage
- ✅ **Role-Based Access Control** - Admin, Faculty, Student roles
- ✅ **Stateless Sessions** - No server-side session storage
- ✅ **CSRF Protection** - Disabled for API (stateless design)
- ✅ **CORS Support** - Configured for frontend origin
- ✅ **Method-Level Security** - `@PreAuthorize` annotations
- ✅ **Service-Level Checks** - `SecurityContextHolder` for ownership/role validation
- ✅ **AOP Logging** - Security audit trails
- ✅ **Custom Error Responses** - JSON formatted 401/403 errors

---

## 🔑 JWT Authentication Flow

### 1. Token Generation (Registration/Login)
```java
// JwtService.generateToken(User user)
String token = Jwts.builder()
  .setClaims(claims)                           // Includes role & userId
  .setSubject(user.getEmail())                 // Email as unique identifier
  .setIssuedAt(new Date())
  .setExpiration(expiration)                   // Token TTL
  .signWith(key, SignatureAlgorithm.HS256)     // HMAC-SHA256 signing
  .compact();
```

### 2. Token Validation (Every Request)
```java
// JwtAuthenticationFilter
if (authHeader != null && authHeader.startsWith("Bearer ")) {
  String token = authHeader.substring(7);
  String username = jwtService.extractUsername(token);
  
  if (jwtService.isTokenValid(token, userDetails)) {
    // Set authentication in SecurityContext
    SecurityContextHolder.getContext().setAuthentication(authToken);
  }
}
```

### 3. Role Extraction
```java
// CustomUserDetailsService
List<GrantedAuthority> authorities = new ArrayList<>();
if (user.getRole() != null) {
  authorities.add(new SimpleGrantedAuthority(user.getRole().getRoleName()));
}
return User.withUsername(user.getEmail())
  .password(user.getPassword())
  .authorities(authorities)  // Includes role for authorization checks
  .build();
```

---

## 🛡️ Security Configuration

```java
// SecurityConfig
http.cors()                                    // Enable CORS for frontend
  .csrf(csrf -> csrf.disable())                // Disable for stateless API
  .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
  .authorizeHttpRequests(auth -> auth
    .requestMatchers("/api/auth/**").permitAll()        // Public: login/register
    .requestMatchers("/swagger-ui/**").permitAll()      // Public: API docs
    .anyRequest().authenticated()                        // All others: require auth
  )
  .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)
  .exceptionHandling(e -> e.authenticationEntryPoint(jwtEntryPoint));

@Bean
public PasswordEncoder passwordEncoder() {
  return new BCryptPasswordEncoder(12);  // Strength 12 = ~2^12 iterations
}
```

---

## 🔒 Authorization Checks

### Endpoint Level
```java
// Only admin and faculty can create users
@PostMapping("/users")
@PreAuthorize("hasAnyAuthority('admin', 'faculty')")
public ResponseEntity<UserDTO> createUser(@RequestBody UserDTO userDTO) { ... }
```

### Service Level (Business Logic)
```java
// UserService.updateUser()
if (hasRole(currentUser, "faculty") && !isEditingSelf) {
  if (!"student".equals(incomingRoleName)) {
    throw new ResponseStatusException(HttpStatus.FORBIDDEN, 
      "Faculty can only manage student users");
  }
}
```

### Ownership Check
```java
// Verify user can only manage themselves or users they're authorized to manage
if (!isAllowedToManageUser(currentUser, targetUser)) {
  throw new ResponseStatusException(HttpStatus.FORBIDDEN, 
    "Not authorized to access this user");
}
```

---

## 📊 Permission Matrix

| Role | Create User | Edit User | Delete User | Manage Courses |
|------|-------------|-----------|-------------|----------------|
| Student | ❌ | Self only | ❌ | ❌ |
| Faculty | Students only | Students only | Students only | ✅ Own courses |
| Admin | ✅ All | ✅ All | ✅ All | ✅ All |

---

## 🚨 Error Handling

### 401 Unauthorized
- Missing or invalid JWT token
- Expired token
- Token signature mismatch

```json
{
  "error": "Unauthorized",
  "message": "Authentication is required to access this resource"
}
```

### 403 Forbidden
- User lacks required role
- No permission to access resource
- Faculty trying to manage admin

```json
{
  "error": "Forbidden",
  "message": "Faculty can only manage student users"
}
```

---

## 📝 API Examples

### Register (Get Token)
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName":"John",
    "lastName":"Doe",
    "email":"john@example.com",
    "password":"Password123",
    "age":25,
    "roleName":"student"
  }'

# Response: {"token":"eyJhbGc...", "tokenType":"Bearer", "user":{...}}
```

### Login (Get Token)
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com", "password":"Password123"}'
```

### Authenticated Request
```bash
TOKEN="eyJhbGc..."
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:8080/api/users
```

---

## 🔐 Password Policy

- **Minimum Length**: 6 characters (enforced on registration)
- **Hashing**: BCrypt with strength 12
- **Salting**: Automatic per BCrypt
- **Update**: Can change password via `/api/users/{id}` endpoint (admin/self only)

---

## 🗝️ JWT Token Structure

```
Header:  {"alg":"HS256","typ":"JWT"}
Payload: {
  "sub":"user@example.com",        // Subject (email)
  "role":"admin",                  // User role
  "userId":123,                    // User ID
  "iat":1234567890,               // Issued at
  "exp":1234571490                // Expiration (1 hour later)
}
Signature: HMACSHA256(header.payload, secret)
```

---

## ⚙️ Configuration

In `application.yml`:
```yaml
# JWT expiration in milliseconds (default: 1 hour = 3600000)
jwt:
  expiration: 3600000
  secret: your-secret-key-here
```

---

## 📚 Security Classes

| Class | Purpose |
|-------|---------|
| `JwtService` | Generate, validate, extract token claims |
| `JwtAuthenticationFilter` | Extract & validate JWT from requests |
| `SecurityConfig` | HTTP security configuration & rules |
| `CustomUserDetailsService` | Load user details & map roles |
| `JwtAuthenticationEntryPoint` | Handle 401 errors with JSON response |
| `SecurityAspect` | AOP-based security logging |

---

## 🎯 Best Practices

1. **Always validate token expiration** - Auto handled by JwtService
2. **Use HTTPS in production** - Protects token in transit
3. **Store JWT securely** - Use httpOnly cookies (currently localStorage)
4. **Rotate secrets periodically** - Update JWT signing key
5. **Log security events** - AOP logging captures all auth checks
6. **Check ownership at service layer** - Never trust only endpoint checks

---

## 🔍 Debugging

### Enable Security Logging
```yaml
# application.yml
logging:
  level:
    org.springframework.security: DEBUG
    com.kmedtech.crud.security: DEBUG
    com.kmedtech.crud.aspect.SecurityAspect: DEBUG
```

### Check Token Contents
```bash
# Use jwt.io to decode token (doesn't verify signature)
# Or use jq:
TOKEN="eyJhbGc..."
echo $TOKEN | cut -d'.' -f2 | base64 -d | jq
```

---

## 📖 More Info

See [README.md](README.md) for backend setup and API endpoints.


