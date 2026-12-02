package com.example.demo.controllers;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entities.Student;

@RestController
@RequestMapping("/api/admin")

public class AdminController {

	@GetMapping("/test")
	public String adminTest() {
	    return "Admin access successful";
	}
	
	
}
