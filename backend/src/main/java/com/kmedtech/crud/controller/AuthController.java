package com.kmedtech.crud.controller;

import com.kmedtech.crud.dto.AuthRequest;
import com.kmedtech.crud.dto.AuthResponse;
import com.kmedtech.crud.dto.AuthUserResponse;
import com.kmedtech.crud.dto.UserDTO;
import com.kmedtech.crud.dto.UserMapper;
import com.kmedtech.crud.model.User;
import com.kmedtech.crud.repository.UserRepository;
import com.kmedtech.crud.security.JwtService;
import com.kmedtech.crud.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import jakarta.validation.Valid;

@Slf4j
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final UserService userService;
    private final UserMapper userMapper;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest authRequest) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authRequest.getEmail(), authRequest.getPassword())
            );

            User user = userRepository.findByEmail(authRequest.getEmail())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials"));

            String token = jwtService.generateToken(user);
            AuthUserResponse authUser = new AuthUserResponse(
                    user.getId(),
                    user.getFirstName() + " " + user.getLastName(),
                    user.getEmail(),
                    user.getAge(),
                    user.getRole() != null ? user.getRole().getRoleName() : null
            );
            return ResponseEntity.ok(new AuthResponse(token, "Bearer", authUser));
        } catch (BadCredentialsException ex) {
            log.warn("Failed login attempt for email={}", authRequest.getEmail());
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
        }
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody UserDTO userDTO) {
        User savedUser = userService.registerStudent(userDTO);
        String token = jwtService.generateToken(savedUser);
        AuthUserResponse authUser = new AuthUserResponse(
                savedUser.getId(),
                savedUser.getFirstName() + " " + savedUser.getLastName(),
                savedUser.getEmail(),
                savedUser.getAge(),
                savedUser.getRole() != null ? savedUser.getRole().getRoleName() : null
        );
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new AuthResponse(token, "Bearer", authUser));
    }
}
