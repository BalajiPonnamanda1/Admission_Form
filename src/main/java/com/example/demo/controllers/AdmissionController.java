package com.example.demo.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entities.Admission;
import com.example.demo.entities.Student;
import com.example.demo.services.AdmissionService;

@RestController
@RequestMapping("/api/admissions")
public class AdmissionController {

    private final AdmissionService admissionService;

    public AdmissionController(AdmissionService admissionService) {
        this.admissionService = admissionService;
    }

    @PostMapping("/apply")
    public Admission apply( @RequestBody Admission admission,Authentication authentication) {

        String email = authentication.getName();

        return admissionService.saveAdmission(admission, email);
    }
    
    @GetMapping("/all")
    public List<Admission> getAllAdmissions() {
        return admissionService.getAllAdmissions();
    }
    
    @PutMapping("/status/{id}")
    public Admission updateStatus(@PathVariable Long id,@RequestParam String status) {

        return admissionService.updateStatus(id, status);
    }
    
    @PutMapping("/assign/{id}")
    public Admission assignClass(
            @PathVariable Long id,
            @RequestParam String className,
            @RequestParam String section) {

        return admissionService.assignClass(id, className, section);
    }
    
    @GetMapping("/myadmission")
    public Admission getMyAdmission(Authentication authentication) {
        String email = authentication.getName();
        return admissionService.getMyAdmission(email);
    }
    
    @GetMapping("/{id}")
    public Admission getAdmissionById(@PathVariable Long id) {
        return admissionService.getAdmissionById(id);
    }
    
    @PostMapping("/offline")
    public Admission createOfflineAdmission(@RequestBody Map<String, Object> request) {

        Student student = new Student(
            null,
            (String) request.get("name"),
            (String) request.get("email"),
            (String) request.get("password"),
            null
        );

        Admission admission = new Admission(
            student,
            java.time.LocalDate.parse((String) request.get("dateOfBirth")),
            (String) request.get("gender"),
            (String) request.get("mobileNumber"),
            (String) request.get("address"),
            (String) request.get("guardianName"),
            (String) request.get("relationship"),
            (String) request.get("guardianMobile"),
            (String) request.get("highestQualification"),
            new java.math.BigDecimal(request.get("percentage").toString()),
            "APPROVED",
            null,
            null,
            null
        );

        return admissionService.createOfflineAdmission(student, admission);
    }
    
}