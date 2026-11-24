package com.with.space.security;

import com.with.space.user.dto.UserAuthData;
import com.with.space.user.mapper.UserMapper;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class LoginUserDetailsService implements UserDetailsService {

    private final UserMapper userMapper;

    public LoginUserDetailsService(UserMapper userMapper) {
        this.userMapper = userMapper;
    }

    @Override
    public UserDetails loadUserByUsername(String userId) {
        UserAuthData user = userMapper.selectAuthUserByUserId(userId);

        if (user == null) {
            throw new UsernameNotFoundException("사용자를 찾을 수 없습니다.");
        }

        return new LoginUser(
                user.getUserKey(),
                user.getUserId(),
                user.getPassword(),
                user.getRole(),
                user.getStatus()
        );
    }
}