package com.with.space.user.service;

import com.with.space.user.domain.User;
import com.with.space.user.dto.UserProfileResponse;
import com.with.space.user.dto.UserSignupRequest;
import com.with.space.user.mapper.UserMapper;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class UserService {

    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserMapper userMapper, PasswordEncoder passwordEncoder) {
        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public UserProfileResponse signup(UserSignupRequest request) {
        if (userMapper.existsByUserId(request.getUserId())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "이미 사용 중인 아이디입니다.");
        }

        User user = new User();
        user.setUserId(request.getUserId());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRegionId(request.getRegionId());
        user.setEmail(request.getEmail());
        user.setNickname(request.getNickname());

        try {
            userMapper.insertUser(user);
        } catch (DuplicateKeyException exception) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "이미 사용 중인 아이디입니다.", exception);
        }

        return getProfile(user.getUserKey());
    }

    @Transactional(readOnly = true)
    public UserProfileResponse getProfile(Long userKey) {
        UserProfileResponse profile = userMapper.selectProfileByUserKey(userKey);

        if (profile == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "사용자를 찾을 수 없습니다.");
        }

        return profile;
    }
}
