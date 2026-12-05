package com.with.space.user.dto;

import java.time.OffsetDateTime;

import org.apache.ibatis.type.Alias;

import lombok.Data;

@Alias("UserProfileResponse")
@Data
public class UserProfileResponse {
    private String userId;
    private String fullName;
    private Long regionId;
    private String email;
    private String nickname;
    private String role;
    private OffsetDateTime lastLoginAt;
    private OffsetDateTime createdAt;
}
