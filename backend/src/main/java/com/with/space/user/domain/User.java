package com.with.space.user.domain;

import java.time.OffsetDateTime;

import org.apache.ibatis.type.Alias;

import lombok.Getter;
import lombok.Setter;

@Alias("User")
@Getter
@Setter
public class User {
    
    private Long userKey;
    private String userId;
    private Long regionId;
    private String password;
    private String email;
    private String nickname;
    private String role;
    private String status;
    private Short passwordFailCount;
    private OffsetDateTime lastLoginAt;
    private OffsetDateTime createdAt;
    private OffsetDateTime updatedAt;

}
