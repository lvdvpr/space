package com.with.space.user.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class UserSignupRequest {

    @NotBlank
    @Size(min = 5, max = 20, message = "아이디는 5자 이상 20자 이하로 입력해주세요.")
    private String userId;

    @NotBlank
    @Size(min = 8, max = 100, message = "비밀번호는 8자 이상 100자 이하로 입력해주세요.")
    @Pattern(
        regexp = "(?=.*[A-Za-z])(?=.*[0-9])(?=.*[\\p{P}\\p{S}]).*",
        message = "비밀번호에는 영문, 숫자, 특수문자가 각각 1개 이상 필요합니다."    
    )
    private String password;

    @NotNull
    private Long regionId;

    @Email
    @Size(max = 200)
    private String email;

    @NotBlank
    @Size(max = 40)
    private String nickname;
}
