package com.with.space.config;

import static jakarta.servlet.http.HttpServletResponse.SC_FORBIDDEN;
import static jakarta.servlet.http.HttpServletResponse.SC_NO_CONTENT;
import static jakarta.servlet.http.HttpServletResponse.SC_UNAUTHORIZED;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.factory.PasswordEncoderFactories;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableMethodSecurity
public class SecurityConfig {

    @Bean
    PasswordEncoder passwordEncoder() {
        return PasswordEncoderFactories
                .createDelegatingPasswordEncoder();
    }

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            /*
             * React SPA용 CSRF 설정.
             * 세션 쿠키 인증에서는 CSRF를 끄지 않는 것이 좋음.
             */
            .csrf(csrf -> csrf.spa())

            .authorizeHttpRequests(auth -> auth
                /*
                 * 로그인 전 접근 허용
                 */
                .requestMatchers(
                    "/api/csrf",
                    "/api/auth/login",
                    "/api/auth/signup",
                    "/error"
                ).permitAll()

                /*
                 * 비회원도 볼 수 있는 상품·지역·카테고리
                 */
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/regions/**",
                    "/api/categories/**",
                    "/api/trades/itemList"
                ).permitAll()

                /*
                 * 관리자 API
                 */
                .requestMatchers("/api/admin/**")
                    .hasRole("ADMIN")

                /*
                 * 나머지는 로그인 필요
                 */
                .anyRequest()
                    .authenticated()
            )

            .sessionManagement(session -> session
                /*
                 * 인증이 필요할 때만 세션 생성
                 */
                .sessionCreationPolicy(
                    SessionCreationPolicy.IF_REQUIRED
                )

                /*
                 * 로그인 성공 시 세션 ID 변경
                 */
                .sessionFixation(fixation ->
                    fixation.changeSessionId()
                )
            )

            /*
             * React SPA에서는 로그인 페이지 대신
             * Spring Security 로그인 필터만 사용
             */
            .formLogin(form -> form
                .loginProcessingUrl("/api/auth/login")
                .usernameParameter("userId")
                .passwordParameter("password")

                /*
                 * 로그인 성공 후 리다이렉트하지 않고 204 반환
                 */
                .successHandler((request, response, authentication) ->
                    response.setStatus(SC_NO_CONTENT)
                )

                /*
                 * 로그인 실패 시 401
                 */
                .failureHandler((request, response, exception) ->
                    response.sendError(SC_UNAUTHORIZED)
                )

                .permitAll()
            )

            .logout(logout -> logout
                /*
                 * CSRF가 활성화되어 있으므로 POST로 호출
                 */
                .logoutUrl("/api/auth/logout")
                .invalidateHttpSession(true)
                .clearAuthentication(true)
                .deleteCookies("SPACE_SESSION")
                .logoutSuccessHandler((request, response, authentication) ->
                    response.setStatus(SC_NO_CONTENT)
                )
            )

            /*
             * 로그인 페이지로 이동하지 않고 HTTP 상태 반환
             */
            .exceptionHandling(exception -> exception
                .authenticationEntryPoint(
                    (request, response, authException) ->
                        response.sendError(SC_UNAUTHORIZED)
                )
                .accessDeniedHandler(
                    (request, response, accessDeniedException) ->
                        response.sendError(SC_FORBIDDEN)
                )
            )

            /*
             * SPA이므로 로그인 후 원래 페이지로
             * 서버 리다이렉트할 필요가 없음
             */
            .requestCache(cache -> cache.disable())

            /*
             * Basic 인증 비활성화
             */
            .httpBasic(httpBasic -> httpBasic.disable());

        return http.build();
    }
}