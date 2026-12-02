package com.example.demo.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entities.Student;
import com.example.demo.exceptions.StudentEmailException;
import com.example.demo.services.StudentService;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

	@Autowired
	private StudentService stuser;

// 
	
	@PostMapping("/register")
	public String Register(@RequestBody Student student) throws StudentEmailException {

//		System.out.println(student.getEmail());
//		System.out.println(student.getName());
	   return stuser.register(student);
	}
	

	@GetMapping("/testPassword")
	public String testPassword() {
	    stuser.testPassword();
	    return "Check console output";
	}
	
	
	
	
	@GetMapping("/profile")
	public Map<String, String> getProfile(Authentication authentication) {

	    Student student = stuser.getStudentProfile(authentication.getName());

	    return Map.of(
	        "name", student.getName(),
	        "email", student.getEmail(),
	        "role", student.getRole()
	    );
	}
	
	@GetMapping("/all")
	public List<Student> getAllStudents() {
	    return stuser.getAllStudents();
	}
	
}
