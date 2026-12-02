package com.example.demo.config;


import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.example.demo.services.CustomUserDetailsService;

import jakarta.servlet.DispatcherType;

	@Configuration
	public class SecurityConfig {

		 @Bean
		    public PasswordEncoder passwordEncoder() {
		        return new BCryptPasswordEncoder();
		    }
		 

@Bean
public SecurityFilterChain securityFilterChain(
        HttpSecurity http,
        AuthenticationProvider authenticationProvider) throws Exception {

    http
        .cors(cors -> cors.configurationSource(corsConfigurationSource()))
        .csrf(csrf -> csrf.disable())
        .authenticationProvider(authenticationProvider)
        .authorizeHttpRequests(auth -> auth
        	    .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
        	    .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

        	    .requestMatchers("/api/students/register").permitAll()
        	    .requestMatchers("/send-mail").permitAll()
        	    // Admin access
        	    .requestMatchers("/api/admin/**").hasRole("ADMIN")
        	    .requestMatchers("/api/students/all").hasRole("ADMIN")
        	    .requestMatchers("/api/admissions/all").hasRole("ADMIN")
        	    .requestMatchers("/api/admissions/status/**").hasRole("ADMIN")
        	    .requestMatchers("/api/admissions/assign/**").hasRole("ADMIN")

        	    // Student access
        	    .requestMatchers("/api/students/**").hasRole("STUDENT")
        	    .requestMatchers("/api/admissions/apply").hasRole("STUDENT")

        	    .anyRequest().authenticated()
        	)
        
        .httpBasic(Customizer.withDefaults());

    return http.build();
}

		 
		 @Bean
		 public AuthenticationProvider authenticationProvider(
		         CustomUserDetailsService userDetailsService) {

		     DaoAuthenticationProvider provider =
		             new DaoAuthenticationProvider(userDetailsService);

		     provider.setPasswordEncoder(passwordEncoder());

		     return provider;
		 }
		 @Bean
		 public CorsConfigurationSource corsConfigurationSource() {

		     CorsConfiguration config = new CorsConfiguration();

		     config.setAllowedOrigins(
		         List.of("http://localhost:5173")
		     );

		     config.setAllowedMethods(
		         List.of("GET", "POST", "PUT", "DELETE", "OPTIONS")
		     );

		     config.setAllowedHeaders(
		         List.of("Authorization", "Content-Type")
		     );

		     config.setAllowCredentials(true);

		     UrlBasedCorsConfigurationSource source =
		         new UrlBasedCorsConfigurationSource();

		     source.registerCorsConfiguration("/**", config);

		     return source;
		 }
	}

