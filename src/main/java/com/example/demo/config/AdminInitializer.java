package com.example.demo.config;




import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.example.demo.entities.Student;
import com.example.demo.repositories.StudentRepository;

@Component
public class AdminInitializer implements CommandLineRunner {

    private final StudentRepository studentRepo;
    private final PasswordEncoder passwordEncoder;
    private final String adminEmail;
    private final String adminPassword;

    public AdminInitializer(
            StudentRepository studentRepo,
            PasswordEncoder passwordEncoder,
            @Value("${app.admin.email}") String adminEmail,
            @Value("${app.admin.password}") String adminPassword) {

        this.studentRepo = studentRepo;
        this.passwordEncoder = passwordEncoder;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
    }

    @Override
    public void run(String... args) {

        if (studentRepo.findByEmail(adminEmail).isEmpty()) {

            Student admin = new Student(
                null,
                "Administrator",
                adminEmail,
                passwordEncoder.encode(adminPassword),
                "ADMIN"
            );

            studentRepo.save(admin);

            System.out.println("Admin account created!");
        }
    }
}

