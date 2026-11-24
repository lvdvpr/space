package com.with.space.user.dto;

import org.apache.ibatis.type.Alias;

import lombok.Data;

@Alias("UserAuthData")
@Data
public class UserAuthData {
    
    private Long userKey;
    private String userId;
    private String password;
    private String role;
    private String status;
    
}
