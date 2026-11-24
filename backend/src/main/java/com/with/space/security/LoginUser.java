package com.with.space.security;

import java.util.Collection;
import java.util.List;

import org.springframework.security.core.CredentialsContainer;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

public final class LoginUser implements UserDetails, CredentialsContainer {

    private final Long userKey;
    private final String userId;
    private String password;
    private final String role;
    private final String status;

    public LoginUser(Long userKey,String userId,String password,String role,String status) {
        this.userKey = userKey;
        this.userId = userId;
        this.password = password;
        this.role = role;
        this.status = status;
    }

    public Long getUserKey() {
        return userKey;
    }

    public String getRole() {
        return role;
    }

    @Override
    public String getUsername() {
        return userId;
    }

    @Override
    public String getPassword() {
        return password;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(
                new SimpleGrantedAuthority("ROLE_" + role)
        );
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return !"SUSPENDED".equals(status);
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return "ACTIVE".equals(status);
    }

    @Override
    public void eraseCredentials() {
        this.password = null;
    }
}
