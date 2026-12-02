package com.example.demo.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.entities.Admission;
import com.example.demo.entities.Student;
import com.example.demo.exceptions.AdmissionNotFoundException;
import com.example.demo.exceptions.MobileNumberValidateException;
import com.example.demo.repositories.AdmissionRepository;
import com.example.demo.repositories.StudentRepository;

import jakarta.transaction.Transactional;

@Service
public class AdmissionService {

    private final AdmissionRepository admissionRepository;
    private final StudentRepository studentRepository;
    private final StudentService studentService;
    public AdmissionService(
            AdmissionRepository admissionRepository,
            StudentRepository studentRepository,StudentService studentService) {

        this.admissionRepository = admissionRepository;
        this.studentRepository = studentRepository;
        this.studentService = studentService ;
    }
    
// to check mobile number format
    public boolean numberValidate(String number)
    {
    	
    	if(number.matches("^[6-9][0-9]{9}$"))
    		return true;
    	else
    		return false;
    }

// student apply admission through online
    public Admission saveAdmission(Admission admission, String email) {

        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        if (admissionRepository.existsByStudent_Id(student.getId())) {
            throw new RuntimeException("Admission already submitted");
        }
        if(numberValidate(admission.getMobileNumber()) == false)
        	throw new MobileNumberValidateException("Enter Valid Mobile Number");
        
        String adnum = "NEIPL" + String.format("%03d", student.getId());
        admission.setStudent(student);
        admission.setStatus("PENDING");
        admission.setAdmissionNumber(adnum);
        admission.setClassName(null);
        admission.setSection(null);
        System.out.println(admission.getMobileNumber());
        return admissionRepository.save(admission);
    }
    
    
 // get  all the admissions    
    public List<Admission> getAllAdmissions() {
        return admissionRepository.findAll();
    }
    
 // to update the status  
    public Admission updateStatus(Long id, String status) {

        Admission admission = admissionRepository
                .findById(id)
                .orElseThrow(() -> new RuntimeException("Admission not found"));

        if (!status.equals("APPROVED") && !status.equals("REJECTED")) {
            throw new RuntimeException("Invalid admission status");
        }

        admission.setStatus(status);

        return admissionRepository.save(admission);
    }
    
    public Admission assignClass(Long id, String className, String section) {

        Admission admission = admissionRepository.findById(id)
                .orElseThrow(() -> new AdmissionNotFoundException("Admission not found"));

        if (!admission.getStatus().equals("APPROVED")) {
            throw new RuntimeException("Approve admission before assigning class");
        }

        admission.setClassName(className);
        admission.setSection(section);

        return admissionRepository.save(admission);
    }
 
 // admin apply for the admission
    @Transactional
    public Admission createOfflineAdmission(Student student, Admission admission) {

        Student savedStudent = studentService.createStudent(student);
        
        admission.setStudent(savedStudent);
        if(numberValidate(admission.getMobileNumber()) == false)
        	throw new MobileNumberValidateException("check your mobile number");
        admission.setStatus("PENDING");
        String adnum = "NEIPL" + String.format("%03d", savedStudent.getId());
        admission.setAdmissionNumber(adnum);

        return admissionRepository.save(admission);
    }
    
// to find the admission form based on email
    public Admission getMyAdmission(String email) {
        return admissionRepository.findByStudent_Email(email)
                .orElseThrow(() -> new AdmissionNotFoundException("No admission found"));
    }
    
    public Admission getAdmissionById(Long id) {

        return admissionRepository.findById(id)
                .orElseThrow(() -> new AdmissionNotFoundException("Admission not found"));
    }
}