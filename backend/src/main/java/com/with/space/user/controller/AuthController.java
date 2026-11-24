package com.with.space.user.controller;

import com.with.space.security.LoginUser;
import com.with.space.user.dto.UserProfileResponse;
import com.with.space.user.dto.UserSignupRequest;
import com.with.space.user.service.UserService;
import jakarta.validation.Valid;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/signup")
    @ResponseStatus(HttpStatus.CREATED)
    public UserProfileResponse signup(@Valid @RequestBody UserSignupRequest request) {
        return userService.signup(request);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, Map<String, String>> handleValidationErrors(MethodArgumentNotValidException exception) {
        Map<String, String> fieldErrors = new LinkedHashMap<>();
        for (FieldError error : exception.getBindingResult().getFieldErrors()) {
            String field = error.getField();
            String message = error.getDefaultMessage();

            if (fieldErrors.containsKey(field)) {
                String previousMessage = fieldErrors.get(field);
                fieldErrors.put(field, previousMessage + " " + message);
            } else {
                fieldErrors.put(field, message);
            }
        }
        return Map.of("fieldErrors", fieldErrors);
    }

    @GetMapping("/me")
    public UserProfileResponse me(@AuthenticationPrincipal LoginUser loginUser) {
        return userService.getProfile(loginUser.getUserKey());
    }
}
