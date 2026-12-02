package com.example.demo.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.entities.Student;
import com.example.demo.repositories.StudentRepository;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private StudentRepository studentRepo;

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {
    	 System.out.println("Login email: " + email);

        Student student = studentRepo.findByEmail(email)
                .orElseThrow(() ->
                    new UsernameNotFoundException("Student not found"));

        System.out.println(
        	    new BCryptPasswordEncoder()
        	        .matches("1234", student.getPassword())
        	);
        
        
        UserDetails user =  User.builder()
                .username(student.getEmail())
                .password(student.getPassword())
                .roles(student.getRole())
                .build();
        System.out.println("Student role: " + user.getAuthorities());
        return user;
    }
}