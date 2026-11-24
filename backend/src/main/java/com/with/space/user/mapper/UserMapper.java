package com.with.space.user.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.with.space.user.domain.User;
import com.with.space.user.dto.UserAuthData;
import com.with.space.user.dto.UserProfileResponse;

@Mapper
public interface UserMapper {
    
    UserAuthData selectAuthUserByUserId(@Param("userId") String userId);

    boolean existsByUserId(@Param("userId") String userId);

    int insertUser(User user);

    UserProfileResponse selectProfileByUserKey(@Param("userKey") Long userKey);
}
