package com.kmedtech.crud.controller;

import com.kmedtech.crud.dto.AuthRequest;
import com.kmedtech.crud.dto.AuthResponse;
import com.kmedtech.crud.dto.LoginResponse;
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
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody AuthRequest authRequest) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authRequest.getEmail(), authRequest.getPassword())
            );

            User user = userRepository.findByEmail(authRequest.getEmail())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials"));

            String token = jwtService.generateToken(user);
            String role = user.getRole() != null ? user.getRole().getRoleName() : null;
            return ResponseEntity.ok(new LoginResponse(token, "Bearer", user.getEmail(), role));
        } catch (BadCredentialsException ex) {
            log.warn("Failed login attempt for email={}", authRequest.getEmail());
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
        }
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody UserDTO userDTO) {
        User savedUser = userService.registerStudent(userDTO);
        UserDTO savedUserDto = userMapper.toDTO(savedUser);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new AuthResponse(
                        savedUserDto.getId(),
                        savedUserDto.getFirstName(),
                        savedUserDto.getLastName(),
                        savedUserDto.getEmail(),
                        savedUserDto.getAge(),
                        savedUserDto.getCourseIds(),
                        savedUserDto.getRoleName()));
    }
}
