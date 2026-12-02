package com.example.demo.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.entities.Admission;
import com.example.demo.entities.Student;
import com.example.demo.exceptions.EmailValidateException;
import com.example.demo.exceptions.StudentEmailException;
import com.example.demo.repositories.AdmissionRepository;
import com.example.demo.repositories.StudentRepository;

@Service
public class StudentService {

	@Autowired
	private StudentRepository studentRepo;

	@Autowired
	private PasswordEncoder passwordEncoder;
	
	@Autowired
	private AdmissionRepository admissionRepository;
	
// Student register
	public String register(Student student) {

		if(emailValidate(student.getEmail()) == false)
		{
			throw new EmailValidateException("Please Check your Email Format!");
		}
		
		if (studentRepo.findByEmail(student.getEmail()).isPresent()) {
		    throw new StudentEmailException("Email is already exists");
		}

	    Student newStudent = new Student(
	        null,
	        student.getName(),
	        student.getEmail(),
	        passwordEncoder.encode(student.getPassword()),
	        "STUDENT"
	    );

	    studentRepo.save(newStudent);

	    return "Registration successful";
	}
	
	
// to validate the email
	public boolean emailValidate(String email) {
	    if (email.matches("[a-z][a-z0-9]*@gmail\\.com")) {
	        return true;
	    }
	    return false;
	}
	
	
// checking password with bcrypt format
	public void testPassword() {

	    Student student = studentRepo
	            .findByEmail("balaji123@gmail.com")
	            .orElseThrow();

	    System.out.println(
	        passwordEncoder.matches("1234", student.getPassword())
	    );
	}
	
	
// record created by admin
	public Student createStudent(Student student) {

	    if (studentRepo.findByEmail(student.getEmail()).isPresent()) {
	        throw new RuntimeException("Email already registered");
	    }

	    student.setPassword(passwordEncoder.encode(student.getPassword()));
	    student.setRole("STUDENT");

	    return studentRepo.save(student);
	}
	
// to known the details of student
	public Student getStudentProfile(String email) {

	    return studentRepo.findByEmail(email)
	            .orElseThrow(() -> new RuntimeException("Student not found"));
	}
	
// to get all students
	public List<Student> getAllStudents() {
	    return admissionRepository.findAll()
	            .stream()
	            .map(Admission::getStudent)
	            .toList();
	}
	
}
